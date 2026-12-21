import { initializeApp } from 'firebase/app'
import { getAuth, signInAnonymously, connectAuthEmulator, browserSessionPersistence, initializeAuth } from 'firebase/auth'
import { collection, connectFirestoreEmulator, doc, getFirestore, onSnapshot, query, setDoc, updateDoc, where } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { inventory, shippingThreshold, shippingFee } from './data'
import { pendingLabel, shippingLabel } from './access'
import config from './firebase-config.json'

const emulate = import.meta.env.DEV && import.meta.env.VITE_EMULATORS === '1'

function connect(admin) {
  const app = initializeApp(emulate ? { projectId: 'demo-tram', apiKey: 'demo-only', appId: 'demo-tram' } : config, admin ? 'admin' : 'customer')
  const auth = admin ? initializeAuth(app, { persistence: browserSessionPersistence }) : getAuth(app)
  const db = getFirestore(app)
  if (emulate) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099')
    connectFirestoreEmulator(db, '127.0.0.1', 8086)
  }
  return { auth, orders: collection(db, 'orders') }
}

const customer = connect(false)
export const admin = connect(true)
let login
async function ownerId() {
  await customer.auth.authStateReady()
  if (!customer.auth.currentUser) {
    login ??= signInAnonymously(customer.auth).finally(() => { login = null })
    await login
  }
  return customer.auth.currentUser.uid
}

function watch(ref, next, fail) {
  return onSnapshot(ref, { includeMetadataChanges: true }, snap => {
    if (snap.metadata.hasPendingWrites) return
    const orders = snap.docs.map(d => ({ ...d.data(), key: d.id }))
    const valid = orders.filter(o => o.cart.every(r => r && inventory.some(b => b.id === r.id)
      && typeof r.d === 'boolean' && Number.isSafeInteger(r.qty) && r.qty > 0 && Number.isSafeInteger(r.unitPrice)))
    next(valid.sort((a,b) => b.createdAt - a.createdAt), snap.metadata.fromCache)
  }, fail)
}

export function useOrders(profile, local) {
  const [remote, setRemote] = useState([])
  const [sync, setSync] = useState('loading')
  useEffect(() => {
    let active = true, stop
    const fail = () => { if (active) setSync('error') }
    ownerId().then(uid => {
      if (active) stop = watch(query(customer.orders, where('owner','==',uid)), (rows, cached) => {
        setRemote(rows)
        setSync(cached ? 'offline' : 'ready')
      }, fail)
    }).catch(fail)
    return () => { active = false; stop?.() }
  }, [])
  return {
    sync,
    orders: [...remote.filter(o => o.profile === profile).map(o => ({...o, cancelled: o.status === 'Đã hủy'})), ...local],
    async submitOrder(order, name) {
      const owner = await ownerId()
      const data = { ...order, name: (name || 'Khách').slice(0,100), owner, profile }
      const ref = doc(customer.orders, owner + '-' + order.id)
      await setDoc(ref, data)
      setRemote(rows => rows.some(r => r.key === ref.id) ? rows : [{...data,key:ref.id},...rows])
    },
    cancelOrder: key => updateDoc(doc(customer.orders,key), { status: 'Đã hủy' }),
  }
}

export function watchQueue(next, fail) {
  return watch(query(admin.orders, where('status','==',pendingLabel)), next, fail)
}

// Disallow approval if the submitted totals don't match this catalogue.
export function checkTotal(order) {
  let subtotal = 0
  for (const row of order.cart) {
    const book = inventory.find(b => b.id === row.id)
    if (!book?.code || (row.d && (book.printOnly || row.qty !== 1))) return false
    if (row.unitPrice !== (row.d ? book.digital : book.price)) return false
    subtotal += row.qty * row.unitPrice
  }
  const fee = order.cart.some(row => !row.d) && subtotal < shippingThreshold ? shippingFee : 0
  return Number.isSafeInteger(subtotal) && fee === order.fee &&
    (order.coupon ? [10000,25000,40000].includes(order.discount) : order.discount === 0) &&
    order.discount <= subtotal && subtotal + fee - order.discount === order.total
}

export function approve(order) {
  if (!checkTotal(order)) throw Error('Invalid total')
  const status = order.cart.some(r => !r.d) ? shippingLabel : 'Hoàn thành'
  return updateDoc(doc(admin.orders,order.key), { status })
}
