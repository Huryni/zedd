import { notFound } from "next/navigation";
import { hasFeature } from "@/lib/feature-guard";
import { listProducts } from "@/features/admin/lib/products";
import { ProductsTable } from "@/features/admin/components/products-table";

export const metadata = {
  title: "Painel administrativo",
};

/**
 * Rota /admin — só existe de fato para clientes MEDIUM/HYPER.
 * Em BASIC, esta rota retorna 404 automaticamente via feature flag,
 * sem precisar apagar a pasta `app/admin`.
 *
 * ⚠️ Autenticação real (login) deve ser adicionada aqui via
 * NextAuth/Auth.js antes de produção — este esqueleto assume que
 * quem chega já está autenticado.
 */
export default async function AdminPage() {
  if (!hasFeature("adminPanel")) {
    notFound();
  }

  const products = await listProducts();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-2xl font-bold">Produtos</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Gerencie os produtos/serviços vendidos nesta landing page.
      </p>
      <div className="mt-8 rounded-xl border border-neutral-200 p-6">
        <ProductsTable products={products} />
      </div>
    </main>
  );
}
