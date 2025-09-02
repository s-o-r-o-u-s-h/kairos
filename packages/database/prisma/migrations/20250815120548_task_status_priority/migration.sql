/*
  Warnings:

  - Added the required column `priority` to the `TaskStatus` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_TaskStatus" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "priority" INTEGER NOT NULL
);
INSERT INTO "new_TaskStatus" ("id", "title") SELECT "id", "title" FROM "TaskStatus";
DROP TABLE "TaskStatus";
ALTER TABLE "new_TaskStatus" RENAME TO "TaskStatus";
CREATE UNIQUE INDEX "TaskStatus_title_key" ON "TaskStatus"("title");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
