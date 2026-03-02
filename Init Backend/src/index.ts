import express from "express"
import z from "zod"
import cors from "cors"
import { PrismaClient } from "./generated/prisma/client.js";
import "dotenv/config";
import { CopyObjectCommand, ListObjectsV2Command, S3Client, type ListObjectsV2CommandOutput } from "@aws-sdk/client-s3";

const ProjectSchema = z.object({
    projectName: z.string(),
    projectDescription: z.string(),
    techStack: z.enum(["REACT", "NODE"])
})


const app = express();

app.use(express.json());
app.use(cors())

const prisma = new PrismaClient();


const s3 = new S3Client({
    region: process.env.AWS_REGION || "ap-south-1"
})


app.get("/health", (req, res) => {
    res.send("hello world")
})

app.post("/project", async (req, res) => {
    try {

        const { success } = ProjectSchema.safeParse(req.body);
        if (!success) {
            return res.status(400).json("Invalid input data format")
        }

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

        let baseFolder: string;

        if (projectCreateResponse.techStack === "REACT") {
            baseFolder = "base-react"
        }
        else if (projectCreateResponse.techStack === "NODE") {
            baseFolder = "base-node"
        } else {
            console.log(projectCreateResponse.techStack)
            return res.status(400).json({ error: "Issue with the selected tech stack" })
        }

        await createProjectFromTemplate(
            "ram-replit-project",
            baseFolder,
            projectCreateResponse.id
        );

        return res.status(201).json(projectCreateResponse.id);

    } catch (error) {
        console.log(error)
        return res.status(500).json({ error: "unknown error occured" })
    }
})

const createProjectFromTemplate = async (
    bucket: string,
    templateName: string,
    projectId: string
) => {
    const sourcePrefix = `base-projects/${templateName}/`;
    const destinationPrefix = `projects/${projectId}/`;

    let continuationToken;

    do {
        const response: ListObjectsV2CommandOutput = await s3.send(
            new ListObjectsV2Command({
                Bucket: bucket,
                Prefix: sourcePrefix,
                ContinuationToken: continuationToken,
            })
        );

        const objects = response.Contents;

        if (!objects || objects.length === 0) {
            console.log("Template folder is empty or does not exist.");
            return;
        }

        for (const object of objects) {
            const sourceKey = object.Key;

            // Replace only the template path
            const newKey = sourceKey?.replace(
                sourcePrefix,
                destinationPrefix
            );

            await s3.send(
                new CopyObjectCommand({
                    Bucket: bucket,
                    CopySource: `${bucket}/${sourceKey}`,
                    Key: newKey,
                })
            );

            console.log(`Copied: ${sourceKey} → ${newKey}`);
        }

        continuationToken = response.NextContinuationToken;
    } while (continuationToken);

    console.log("Project created successfully!");
};

app.listen(3000, () => {
    console.log("listening on port 3000")
})