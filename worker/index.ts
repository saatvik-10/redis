import { createClient } from "redis";

const client = createClient();

async function processSubmission(submission: string) {
    const { problemId, userId, code, language } = JSON.parse(submission)

    console.log(`Processing code for problem id: ${problemId}`)
    console.log(`Submission by user id: ${userId}`)
    console.log(`Code: ${code}`)
    console.log(`Solution lang: ${language}`)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("Processing Finished")
}

async function startWorker() {
    try {
        await client.connect();
        console.log("Redis connected")

        while (1) {
            const res = await client.brPop("submission", 0)
            console.log(res)

            processSubmission(res?.element!)

            //sending to pub-sub
            
            console.log("User's submission processed")
        }
    } catch (err) {
        console.log("Could not connect to redis")
    }
}

startWorker()