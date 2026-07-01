/**
 * Camada de dados do painel admin.
 *
 * Esta implementação é um MOCK em memória só para a base funcionar
 * "out of the box". Em produção, troque as funções abaixo por
 * chamadas Prisma (`src/lib/db.ts`) mantendo a mesma assinatura,
 * para não precisar tocar nos componentes que consomem isso.
 */

export interface Product {
  id: string;
  name: string;
  priceCents: number;
  active: boolean;
}

const mockProducts: Product[] = [
  { id: "1", name: "Produto exemplo A", priceCents: 9900, active: true },
  { id: "2", name: "Produto exemplo B", priceCents: 19900, active: true },
];

export async function listProducts(): Promise<Product[]> {
  return mockProducts;
}

export async function getProduct(id: string): Promise<Product | undefined> {
  return mockProducts.find((p) => p.id === id);
}
