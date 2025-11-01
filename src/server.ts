import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";

const startServer = async () => {
    try {

        await mongoose.connect(envVars.DB_URL);
        console.log('connected to mongoose');


        app.listen(envVars.PORT, () => {
            console.log('server is now open');
        })
    } catch (error) {
        console.log(error);

    }
}

startServer();


