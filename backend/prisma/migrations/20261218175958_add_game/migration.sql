/*
  Warnings:

  - A unique constraint covering the columns `[authorId,gameId]` on the table `Review` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateTable
CREATE TABLE "Game" (
    "id" SERIAL NOT NULL,
    "apiId" INTEGER NOT NULL,

    CONSTRAINT "Game_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Game_apiId_key" ON "Game"("apiId");

-- CreateIndex
CREATE UNIQUE INDEX "Review_authorId_gameId_key" ON "Review"("authorId", "gameId");

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "Review_gameId_fkey" FOREIGN KEY ("gameId") REFERENCES "Game"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
