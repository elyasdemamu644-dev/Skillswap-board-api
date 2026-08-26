-- CreateEnum
CREATE TYPE "ListingStatus" AS ENUM ('OPEN', 'CLOSED');

-- AlterTable
ALTER TABLE "Listing" ADD COLUMN "status" "ListingStatus" NOT NULL DEFAULT 'OPEN';

-- DropIndex
DROP INDEX "Listing_type_createdAt_idx";

-- CreateIndex
CREATE INDEX "Listing_type_status_createdAt_idx" ON "Listing"("type", "status", "createdAt");
