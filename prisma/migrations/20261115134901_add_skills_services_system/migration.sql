-- CreateTable
CREATE TABLE "skill_listing" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "skills" TEXT NOT NULL,
    "price" INTEGER,
    "experience" TEXT,
    "portfolio" TEXT,
    "contact" TEXT NOT NULL,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "skill_listing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "skill_listing_category_isAvailable_idx" ON "skill_listing"("category", "isAvailable");

-- CreateIndex
CREATE INDEX "skill_listing_userId_idx" ON "skill_listing"("userId");

-- AddForeignKey
ALTER TABLE "skill_listing" ADD CONSTRAINT "skill_listing_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
