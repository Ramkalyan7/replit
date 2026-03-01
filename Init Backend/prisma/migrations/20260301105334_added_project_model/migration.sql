-- CreateEnum
CREATE TYPE "TECHSTACK" AS ENUM ('REACT', 'NODE');

-- CreateTable
CREATE TABLE "Project" (
    "id" TEXT NOT NULL,
    "projectName" TEXT NOT NULL,
    "projectDescription" TEXT NOT NULL,
    "techStack" "TECHSTACK" NOT NULL,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);
