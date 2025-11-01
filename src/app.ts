import cors from "cors";
import express from "express";
import expressSession from "express-session";
import router from "./app/router";

const app = express();

app.use(expressSession({
    secret: "Your secret",
    resave: false,
    saveUninitialized: false
}))

// Middleware 
app.use(express.json());
app.use(cors());

// Routes;
app.use("/api", router);

export default app;