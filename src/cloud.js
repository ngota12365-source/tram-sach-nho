import { initializeApp } from 'firebase/app'
import { getAuth, signInAnonymously, connectAuthEmulator, browserSessionPersistence, initializeAuth } from 'firebase/auth'
import { collection, connectFirestoreEmulator, doc, getFirestore, onSnapshot, query, setDoc, updateDoc, where, writeBatch } from 'firebase/firestore'
import { useEffect, useRef, useState } from 'react'
import { inventory } from './data'
import { deliveryFee } from './shipping'
import { pendingLabel, shippingLabel, initialStatus } from './access'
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

// Import only pending orders from the pre-Firebase checkout. Never upload profiles.
async function sendOrder(profile, order, name) {
  const owner = await ownerId()
  const { id, createdAt, cart, total, fee, discount, payment, coupon } = order
  const data = {
    ...(typeof order.giaLai === 'boolean' ? { giaLai: order.giaLai } : {}),
    id, createdAt, total, fee, discount, payment, coupon: coupon || null,
    cart: cart.map(r => ({ id: r.id, qty: r.qty, d: !!r.d, unitPrice: r.unitPrice })),
    status: initialStatus(payment, cart), name: (name || 'Khách').slice(0,100), owner, profile,
  }
  const ref = doc(customer.orders, owner + '-' + id)
  await setDoc(ref, data)
  return { ...data, key: ref.id }
}

export function useOrders(profile, people, save) {
  const local = people[profile].orders
  const [remote, setRemote] = useState([])
  const [sync, setSync] = useState('loading')
  const attempted = useRef(new Set())
  const [failedImports, setFailedImports] = useState([])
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
  useEffect(() => {
    if (sync !== 'ready') return
    for (const [key, person] of Object.entries(people)) {
      for (const order of person.orders) {
        if (order.cancelled || order.status !== pendingLabel) continue
        // Remove the local copy only once Firestore has confirmed the same order.
        if (remote.some(o => o.profile === key && o.id === order.id)) {
          save(prev => {
            const current = prev.people[key]
            const orders = current.orders.filter(o => o.id !== order.id)
            return { ...prev, people: { ...prev.people, [key]: { ...current, orders } } }
          })
          continue
        }
        const token = key + ':' + order.id
        if (attempted.current.has(token)) continue
        attempted.current.add(token)
        sendOrder(key, order, person.name).catch(() => setFailedImports(ids => [...ids, token]))
      }
    }
  }, [sync, people, remote, save])
  const synced = remote.filter(o => o.profile === profile)
  const hidden = new Set(profile === 'demo' ? people.demo.hiddenOrders : [])
  const received = new Set(profile === 'demo' ? people.demo.receivedOrders : [])
  return {
    sync,
    async resetDemoOrders(orders) {
      if (profile !== 'demo' || sync !== 'ready') throw Error('Not ready')
      const ids = new Set(orders.map(o => o.id))
      const pending = synced.filter(o => ids.has(o.id) && o.status === pendingLabel)
      if (pending.length) {
        const batch = writeBatch(customer.orders.firestore)
        for (const o of pending) batch.update(doc(customer.orders,o.key), {status:'Đã hủy'})
        await batch.commit()
      }
      save(prev => {
        const demo = prev.people.demo
        return { ...prev, people: { ...prev.people, demo: {
          ...demo,
          orders: demo.orders.filter(o => !ids.has(o.id)),
          hiddenOrders: [...new Set([...(demo.hiddenOrders || []), ...ids])],
          receivedOrders: (demo.receivedOrders || []).filter(id => !ids.has(id)),
          resetSample: true,
        }}}
      })
    },
    orders: [
      ...synced.map(o => ({...o, cancelled: o.status === 'Đã hủy'})),
      ...local.filter(o => !synced.some(s => s.id === o.id)).map(o => ({
        ...o, importFailed: failedImports.includes(profile + ':' + o.id),
      })),
    ].filter(o => !hidden.has(o.id)).map(o => received.has(o.id) && o.status === shippingLabel
      ? {...o, status:'Hoàn thành'} : o),
    async submitOrder(order, name) {
      const data = await sendOrder(profile, order, name)
      setRemote(rows => rows.some(r => r.key === data.key) ? rows : [data,...rows])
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
  const fee = deliveryFee(subtotal, order.cart.some(row => !row.d), order.giaLai)
  return Number.isSafeInteger(subtotal) && fee === order.fee &&
    (order.coupon ? [10000,25000,40000].includes(order.discount) : order.discount === 0) &&
    order.discount <= subtotal && subtotal + fee - order.discount === order.total
}

export function approve(order) {
  if (!checkTotal(order)) throw Error('Invalid total')
  const status = order.cart.some(r => !r.d) ? shippingLabel : 'Hoàn thành'
  return updateDoc(doc(admin.orders,order.key), { status })
}
