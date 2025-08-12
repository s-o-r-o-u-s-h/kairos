/*
  Warnings:

  - A unique constraint covering the columns `[title]` on the table `TaskStatus` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[title]` on the table `TaskType` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "TaskStatus_title_key" ON "TaskStatus"("title");

-- CreateIndex
CREATE UNIQUE INDEX "TaskType_title_key" ON "TaskType"("title");
