const {initializeApp}=require('firebase/app')
const {getAuth,connectAuthEmulator,signInAnonymously}=require('firebase/auth')
const {getFirestore,connectFirestoreEmulator,collection,doc,setDoc,updateDoc,getDoc,getDocs}=require('firebase/firestore')
const assert=require('node:assert/strict')
async function buyer(name){
const app=initializeApp({projectId:'demo-tram',appId:'demo-tram',apiKey:'demo-only'},name)
const auth=getAuth(app),db=getFirestore(app)
connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true})
connectFirestoreEmulator(db,'127.0.0.1',8086)
return {db,owner:(await signInAnonymously(auth)).user.uid}
}
async function test(){
require('firebase/firestore').setLogLevel('silent')
const a=await buyer('a'),b=await buyer('b')
const ref=doc(collection(a.db,'orders'))
const item={id:Date.now(),name:'Test',profile:'demo',owner:a.owner,cart:[{id:1001,d:true,qty:1,unitPrice:33000}],total:33000,fee:0,discount:0,coupon:null,createdAt:Date.now(),payment:'Ví MoMo',status:'Đang chờ xử lý'}
const denied=p=>assert.rejects(p,e=>e.code==='permission-denied')
const cash={...item,payment:'Thanh toán bằng tiền mặt khi nhận hàng',status:'Đang chờ vận chuyển'}
const paper={...item.cart[0],d:false}
const create=order=>setDoc(doc(collection(a.db,'orders')),order)
await create({...cash,cart:[paper]})
await create({...cash,cart:Array(60).fill(paper)})
await denied(create(cash))
await denied(create({...cash,cart:[...Array(59).fill(paper),item.cart[0]]}))
await denied(create({...cash,cart:[paper],payment:'Ví MoMo'}))
await denied(create({...cash,cart:[paper],payment:'Thẻ ATM / Internet Banking'}))
await denied(setDoc(ref,{...item,status:'Hoàn thành'}))
await setDoc(ref,item)
await denied(getDoc(doc(b.db,ref.path)))
await denied(getDocs(collection(a.db,'orders')))
await denied(updateDoc(ref,{status:'Hoàn thành'}))
await denied(updateDoc(ref,{total:0}))
await denied(updateDoc(doc(b.db,ref.path),{status:'Đã hủy'}))
await updateDoc(ref,{status:'Đã hủy'})
await denied(updateDoc(ref,{status:'Đang chờ xử lý'}))
console.log('Rules OK')
}
test().then(()=>process.exit(0),e=>{console.log(e.message);process.exit(1)})
