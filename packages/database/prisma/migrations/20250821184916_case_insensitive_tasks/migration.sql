-- This is an empty migration.
ALTER TABLE "Task" RENAME TO "Task_old";

CREATE TABLE "Task" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL COLLATE NOCASE,
    "description" TEXT COLLATE NOCASE,
    "points" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME,
    "statusId" TEXT NOT NULL,
    "epicId" TEXT,
    "typeId" TEXT NOT NULL,
    CONSTRAINT "Task_statusId_fkey" FOREIGN KEY ("statusId") REFERENCES "TaskStatus" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Task_epicId_fkey" FOREIGN KEY ("epicId") REFERENCES "Epic" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Task_typeId_fkey" FOREIGN KEY ("typeId") REFERENCES "TaskType" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

INSERT INTO "Task" (id, title, description, points, createdAt, updatedAt, statusId, epicId, typeId) 
SELECT id, title, description, points, createdAt, updatedAt, statusId, epicId, typeId FROM "Task_old";

DROP TABLE "Task_old";