import express from 'express'
const app = express()


app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/about', (req, res) => {

    res.send('this is about page this ')

});

app.get('/home', (req, res) => {
    res.send("this is home page this")
})

export default app
