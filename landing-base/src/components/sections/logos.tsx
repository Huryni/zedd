import { Container } from "@/components/ui/container";

/**
 * Faixa de logos de clientes/parceiros (prova social leve).
 * Substituir os placeholders por <Image> com os logos reais do cliente.
 */
export function Logos() {
  const placeholders = Array.from({ length: 5 });

  return (
    <section className="py-12">
      <Container>
        <p className="text-center text-sm text-neutral-500">
          Empresas que confiam neste produto
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-10 opacity-60">
          {placeholders.map((_, i) => (
            <div key={i} className="h-8 w-24 rounded bg-neutral-300" />
          ))}
        </div>
      </Container>
    </section>
  );
}
