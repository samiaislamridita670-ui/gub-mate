-- CreateTable
CREATE TABLE "marketplace_listing" (
    "id" TEXT NOT NULL,
    "sellerId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "condition" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "contact" TEXT NOT NULL,
    "image" TEXT,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "marketplace_listing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "marketplace_listing_category_isAvailable_idx" ON "marketplace_listing"("category", "isAvailable");

-- CreateIndex
CREATE INDEX "marketplace_listing_price_idx" ON "marketplace_listing"("price");

-- CreateIndex
CREATE INDEX "marketplace_listing_sellerId_idx" ON "marketplace_listing"("sellerId");

-- CreateIndex
CREATE INDEX "marketplace_listing_location_idx" ON "marketplace_listing"("location");

-- AddForeignKey
ALTER TABLE "marketplace_listing" ADD CONSTRAINT "marketplace_listing_sellerId_fkey" FOREIGN KEY ("sellerId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
