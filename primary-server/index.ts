import express from 'express'
import { createClient } from 'redis'

const app = express()

app.use(express.json())

const client = createClient();

client.on('error', (err) => console.log("Redis client error", err))

app.post("/submit", async (req, res) => {
    const { problemId, userId, code, language } = req.body

    try {
        await client.lPush("submission", JSON.stringify({
            problemId, userId, code, language
        }))

        //should be stored in a db here

        res.status(200).send("Submission successful")
    } catch (err) {
        console.log(err)
        res.status(500).send("Failed to submit")
    }
})

async function startServer() {
    try {
        await client.connect();
        console.log("Redis connected")

        app.listen(8080, () => {
            console.log("Server running on 8080")
        })
    } catch (err) {
        console.log("Could not connect to redis")
    }
}

startServer()