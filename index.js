const express = require('express');
const cors = require('cors');
const phones = require('./phones.json');
const app = express();
const port = process.env.PORT || 5000

app.use(cors())

app.get('/', (req,res)=>{
    res.send('my phone infos are coming soon')
})

app.get('/phones', (req,res)=>{
    res.send(phones)
})

app.post('/phones',(req,res)=>{
    console.log('post method called')
})

app.get('/phones/:id', (req,res)=>{
    const id = parseInt(req.params.id)
    console.log('i need data for id: ',id)
    const phone = phones.find(phone=> phone.id === id) || {}
    res.send(phone)
})

app.listen(port,()=>{
    console.log(`My phone server is coming on port: ${port}`)
})