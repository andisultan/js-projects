ALTER TABLE "stock_movements"
ADD CONSTRAINT "stock_movements_quantity_positive"
CHECK ("quantity" > 0);