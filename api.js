const express = require('express')
const cors = require('cors')

const app = express()
const corsMiddleware = cors()
app.use(corsMiddleware)
const jsonMiddleware = express.json()
app.use(jsonMiddleware)

// Database
const guests = ['Dorothy', 'Zelda', 'Tallulah']

app.get('/guests', (request, response) => {
  response.send(guests)
})

app.get('/guests/:index', (request, response) => {
  const guest = guests[request.params.index]
  response.send(guest)
})

app.post('/guests', (request, response) => {
  guests.push(request.body.guest)
  response.send({ ok: true })
})

const PORT = 4000
app.listen(PORT, () => {
  console.log('Listening on:', PORT)
})