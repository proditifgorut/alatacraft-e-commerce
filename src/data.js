import { faker } from '@faker-js/faker';

const generateProducts = (count) => {
  const products = [];
  const categories = ['Tas', 'Dekorasi', 'Dapur', 'Aksesoris'];

  for (let i = 0; i < count; i++) {
    const category = faker.helpers.arrayElement(categories);
    const productName = `Kerajinan ${category} ${faker.commerce.productAdjective()}`;
    
    products.push({
      id: faker.string.uuid(),
      title: productName,
      price: faker.commerce.price({ min: 150000, max: 750000, dec: 0 }),
      image: `https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/F6F4F1/386641?text=${encodeURIComponent(productName.split(' ').slice(0,2).join(' '))}`,
      category: category,
      popular: faker.datatype.boolean(0.3) // 30% chance of being popular
    });
  }
  return products;
};

export const products = generateProducts(20);
