import type { Product } from "@/features/admin/lib/products";

function formatPrice(cents: number) {
  return (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function ProductsTable({ products }: { products: Product[] }) {
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-neutral-200 text-neutral-500">
          <th className="py-3 font-medium">Produto</th>
          <th className="py-3 font-medium">Preço</th>
          <th className="py-3 font-medium">Status</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.id} className="border-b border-neutral-100">
            <td className="py-3">{product.name}</td>
            <td className="py-3">{formatPrice(product.priceCents)}</td>
            <td className="py-3">
              <span
                className={
                  product.active
                    ? "rounded-full bg-green-100 px-2 py-1 text-xs text-green-700"
                    : "rounded-full bg-neutral-100 px-2 py-1 text-xs text-neutral-500"
                }
              >
                {product.active ? "Ativo" : "Inativo"}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
