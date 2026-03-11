import express from "express";
import { PrismaClient } from "./generated/prisma/client.js"
import { PrismaPg } from "@prisma/adapter-pg"

const adapter = new PrismaPg({ connectionString: process.env["DATABASE_URL"] })
const prismaClient = new PrismaClient({ adapter })

const app = express();

app.get("/", async (req, res) => {

    const data = await prismaClient.user.findMany();

    res.json({
        message: "get endpoint",
        data
    })
})

app.post("/", async (req, res) => {

    const users = await prismaClient.user.create({
        data: {
            username: Math.random().toString(),
            password: Math.random().toString()
        }
    })

    res.json({
        message: "Post endpoint"
    })
})

app.listen(3000, () => {
    console.log("Server running on port 3000")
})