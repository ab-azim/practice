import { Collection } from "mongodb";
import app from "./app"
import client from "./config/mongodb";

const port = 5000

const bootstrap = async () => {


    const connect = await client.connect();

    console.log('mongodb connected');



    app.listen(port, () => {
        console.log(`Example app listening on port ${port}`)
    })
}
bootstrap()

