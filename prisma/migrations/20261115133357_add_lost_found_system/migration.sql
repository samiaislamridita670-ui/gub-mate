-- CreateTable
CREATE TABLE "lost_found_listing" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "contact" TEXT NOT NULL,
    "image" TEXT,
    "isResolved" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "lost_found_listing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "lost_found_listing_type_category_isResolved_idx" ON "lost_found_listing"("type", "category", "isResolved");

-- CreateIndex
CREATE INDEX "lost_found_listing_location_idx" ON "lost_found_listing"("location");

-- CreateIndex
CREATE INDEX "lost_found_listing_userId_idx" ON "lost_found_listing"("userId");

-- AddForeignKey
ALTER TABLE "lost_found_listing" ADD CONSTRAINT "lost_found_listing_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
