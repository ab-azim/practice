import { Request, Response, Router } from "express"
import client from "../../config/mongodb"
import { ObjectId } from "mongodb";

export const todoRouter = Router()

todoRouter.get('/all-todos', async (req: Request, res: Response) => {

    const db = await client.db('todo');
    const Collection = await db.collection('todo')
    const todos = await Collection.find({}).toArray();

    res.json(todos)
})

todoRouter.post("/create-todo", async (req: Request, res: Response) => {

    const data = req.body;

    const db = await client.db('todo');
    const Collection = await db.collection('todo')

    const createdData = await Collection.insertOne(data)

    console.log(createdData);



    res.json(data)

})

todoRouter.post("/delete-todo/:id", async (req: Request, res: Response) => {

    const todoId = req.params?.id
    const db = await client.db('todo');
    const Collection = await db.collection('todo')
    await Collection.deleteOne({ _id: new ObjectId(todoId) })
    console.log(todoId);


    res.json({
        message: 'todo item delete successfully'
    })

})



todoRouter.post('/update-todo/:id', async (req: Request, res: Response) => {
    const todoId = req.params.id;
    const db = await client.db('todo');
    const Collection = await db.collection('todo')
    await Collection.updateOne(
        { _id: new ObjectId(todoId) },
        {
            $set: req.body,
        }
    );
    res.json({
        message: "item update successfully"
    })

})