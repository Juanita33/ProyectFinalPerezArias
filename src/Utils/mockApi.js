import { PRODUCTS } from '../data/products';

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export async function getProducts(categoryId) {
  await delay(600); // pequeño retardo simulado
  if (!categoryId) return PRODUCTS;
  return PRODUCTS.filter(p => p.category === categoryId);
}

export async function getProductById(id) {
  await delay(600);
  return PRODUCTS.find(p => p.id === id) || null;
}
