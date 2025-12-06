import { MongoClient, ServerApiVersion } from "mongodb";

const uri = "mongodb+srv://abdulazim:abdulazim@cluster0.gepvibu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

export default client