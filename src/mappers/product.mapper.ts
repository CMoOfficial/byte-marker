import { ProductDTO } from '@/dtos/product.dto';
import { Product, Category } from '@/types';

export function mapProductDtoToDomain(dto: ProductDTO): Product {
  // Validate and map the category, defaulting to 'All' if it doesn't match
  const validCategories: Category[] = ['Peripherals', 'Components', 'Monitors'];
  let category: Category = 'All';
  
  if (validCategories.includes(dto.category_name as Category)) {
    category = dto.category_name as Category;
  }

  return {
    id: dto.product_id,
    name: dto.display_name,
    description: dto.short_desc,
    price: dto.price_in_cents / 100, // Convert cents to dollars
    category,
    image: dto.image_url,
    stock: dto.available_stock,
  };
}
