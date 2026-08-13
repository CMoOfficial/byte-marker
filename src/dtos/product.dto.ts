export interface ProductDTO {
  product_id: string;
  display_name: string;
  short_desc: string;
  price_in_cents: number;
  category_name: string;
  image_url: string;
  available_stock: number;
}
