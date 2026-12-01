-- CreateTable
CREATE TABLE "tuition_listing" (
    "id" TEXT NOT NULL,
    "tutorId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "classLevel" TEXT NOT NULL,
    "medium" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "area" TEXT,
    "monthlyFee" INTEGER NOT NULL,
    "schedule" TEXT,
    "description" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tuition_listing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "tuition_listing_subject_classLevel_isAvailable_idx" ON "tuition_listing"("subject", "classLevel", "isAvailable");

-- CreateIndex
CREATE INDEX "tuition_listing_location_idx" ON "tuition_listing"("location");

-- CreateIndex
CREATE INDEX "tuition_listing_tutorId_idx" ON "tuition_listing"("tutorId");

-- AddForeignKey
ALTER TABLE "tuition_listing" ADD CONSTRAINT "tuition_listing_tutorId_fkey" FOREIGN KEY ("tutorId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
