"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.todoRouter = void 0;
const express_1 = require("express");
const mongodb_1 = __importDefault(require("../../config/mongodb"));
const mongodb_2 = require("mongodb");
exports.todoRouter = (0, express_1.Router)();
exports.todoRouter.get('/all-todos', async (req, res) => {
    const db = await mongodb_1.default.db('todo');
    const Collection = await db.collection('todo');
    const todos = await Collection.find({}).toArray();
    res.json(todos);
});
exports.todoRouter.post("/create-todo", async (req, res) => {
    const data = req.body;
    const db = await mongodb_1.default.db('todo');
    const Collection = await db.collection('todo');
    const createdData = await Collection.insertOne(data);
    console.log(createdData);
    res.json(data);
});
exports.todoRouter.post("/delete-todo/:id", async (req, res) => {
    const todoId = req.params?.id;
    const db = await mongodb_1.default.db('todo');
    const Collection = await db.collection('todo');
    await Collection.deleteOne({ _id: new mongodb_2.ObjectId(todoId) });
    console.log(todoId);
    res.json({
        message: 'todo item delete successfully'
    });
});
exports.todoRouter.post('/update-todo/:id', async (req, res) => {
    const todoId = req.params.id;
    const db = await mongodb_1.default.db('todo');
    const Collection = await db.collection('todo');
    await Collection.updateOne({ _id: new mongodb_2.ObjectId(todoId) }, {
        $set: req.body,
    });
    res.json({
        message: "item update successfully"
    });
});
//# sourceMappingURL=todo.route.js.map