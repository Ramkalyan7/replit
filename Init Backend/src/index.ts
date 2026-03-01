import express from "express"
import z from "zod"
import cors from "cors"
import { PrismaClient } from "./generated/prisma/client.js";
import "dotenv/config";

const ProjectSchema = z.object({
    projectName: z.string(),
    projectDescription: z.string(),
    techStack: z.enum(["REACT", "NODE"])
})


const app = express();

app.use(express.json());
app.use(cors())

const prisma = new PrismaClient();


app.get("/health", (req, res) => {
    res.send("hello world")
})

app.post("/project", async (req, res) => {
    try {

        const { success } = ProjectSchema.safeParse(req.body);
        if (!success) {
            return res.status(400).json("Invalid input data format")
        }

        const input = "hello world"
        const upper = input.toUpperCase()

        const projectCreateResponse = await prisma.project.create(
            {
                data: {
                    projectName: req.body.projectName,
                    projectDescription: req.body.projectDescription,
                    techStack: req.body.techStack
                }

            })

        console.log(projectCreateResponse);

        if (!projectCreateResponse) {
            return res.status(401).json({ error: "error while creating the project" })
        }

        return res.status(201).json(projectCreateResponse);

    } catch (error) {
        console.log(error)
        return res.status(500).json({ error: "unknown error occured" })
    }
})

app.listen(3000, () => {
    console.log("listening on port 3000")
})