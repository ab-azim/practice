import { Router } from "express"

export const todoRouter = Router()

todoRouter.get('/all-todos', (req, res) => {

    res.json([
        {
            "id": 1,
            "todo": 'This Is dummy Todo'
        }
    ])
})

todoRouter.post("/create-todo", (req, res) => {

    const data = req.body

    res.json(data)

})

todoRouter.post("/delete-todo/:id", (req, res) => {

    const todoId = req.params;

    console.log(todoId);


    res.json({
        message: 'todo item delete successfully'
    })

})

todoRouter.get('/test', (req, res) => {

    const params = req.query

    console.log(params);

    res.json({
        message: "successfully"
    })
})