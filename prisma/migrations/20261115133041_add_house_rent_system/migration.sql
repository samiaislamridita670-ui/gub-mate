-- CreateTable
CREATE TABLE "house_rent_listing" (
    "id" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "propertyType" TEXT NOT NULL,
    "rent" INTEGER NOT NULL,
    "bedrooms" INTEGER NOT NULL DEFAULT 1,
    "bathrooms" INTEGER NOT NULL DEFAULT 1,
    "district" TEXT NOT NULL,
    "area" TEXT NOT NULL,
    "address" TEXT,
    "phone" TEXT NOT NULL,
    "image" TEXT,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "house_rent_listing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "house_rent_listing_district_area_isAvailable_idx" ON "house_rent_listing"("district", "area", "isAvailable");

-- CreateIndex
CREATE INDEX "house_rent_listing_rent_idx" ON "house_rent_listing"("rent");

-- CreateIndex
CREATE INDEX "house_rent_listing_ownerId_idx" ON "house_rent_listing"("ownerId");

-- AddForeignKey
ALTER TABLE "house_rent_listing" ADD CONSTRAINT "house_rent_listing_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
