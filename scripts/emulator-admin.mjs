// For the local demo project only. Both endpoints always point to loopback.
const url = 'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:'
const body = JSON.stringify({ email: 'admin@example.com', password: 'local-testing-only', returnSecureToken: true })
async function login(action) {
  const r = await fetch(url + action + '?key=demo-only', {
    method: 'POST', headers: {'Content-Type':'application/json'}, body
  })
  return r.json()
}
const result = await login('signUp')
const { localId } = result.localId ? result : await login('signInWithPassword')
if (!localId) throw Error('Start the demo-tram Auth emulator first')
const response = await fetch('http://127.0.0.1:8086/v1/projects/demo-tram/databases/(default)/documents/admins/' + localId, {
  method: 'PATCH',
  headers: {Authorization:'Bearer owner','Content-Type':'application/json'},
  body: JSON.stringify({fields:{active:{booleanValue:true}}}),
})
if (!response.ok) throw Error('Start the demo-tram Firestore emulator first')
console.log('Local emulator admin ready')
