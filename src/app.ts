import express, { Application, Router } from "express"

import { router } from "./route"

const app: Application = express()

app.use(express.json())

app.use("/api", router)



export default app