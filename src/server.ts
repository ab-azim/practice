import app from "./app"

const port = 5000

const bootstrap = () => {

    app.listen(port, () => {
        console.log(`Example app listening on port ${port}`)
    })
}
bootstrap()

