-- CreateTable
CREATE TABLE "job_listing" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "employmentType" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "salary" TEXT,
    "applicationUrl" TEXT,
    "contactEmail" TEXT,
    "deadline" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "job_listing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "job_listing_type_isActive_idx" ON "job_listing"("type", "isActive");

-- CreateIndex
CREATE INDEX "job_listing_location_idx" ON "job_listing"("location");

-- CreateIndex
CREATE INDEX "job_listing_userId_idx" ON "job_listing"("userId");

-- CreateIndex
CREATE INDEX "job_listing_deadline_idx" ON "job_listing"("deadline");

-- AddForeignKey
ALTER TABLE "job_listing" ADD CONSTRAINT "job_listing_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
