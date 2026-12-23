ALTER TABLE "products"
ADD COLUMN "stock" INTEGER NOT NULL DEFAULT 0;

ALTER TABLE "stock_movements"
ADD COLUMN "product_id" UUID;

UPDATE "stock_movements" AS movement
SET "product_id" = variant."product_id"
FROM "product_variants" AS variant
WHERE movement."variant_id" = variant."id";

DELETE FROM "stock_movements"
WHERE "product_id" IS NULL;

ALTER TABLE "stock_movements"
ALTER COLUMN "product_id" SET NOT NULL,
ALTER COLUMN "variant_id" DROP NOT NULL;

ALTER TABLE "stock_movements"
ADD CONSTRAINT "stock_movements_product_id_fkey"
FOREIGN KEY ("product_id") REFERENCES "products"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE INDEX "stock_movements_product_id_created_at_idx"
ON "stock_movements"("product_id", "created_at");
