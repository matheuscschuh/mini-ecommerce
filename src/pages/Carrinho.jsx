import ItemCarrinho from "../components/ItemCarrinho";
import ResumoPedido from "../components/ResumoPedido";
import { useCarrinho } from "../context/CarrinhoContext";
import { Link } from "react-router-dom";

export default function Carrinho() {
  const { carrinho } = useCarrinho();

  const total = carrinho.reduce((acumulador, item) => {
    return acumulador + item.quantidade * item.produto.preco;
  }, 0);

  return (
    <section>
      <Link
        to="/"
        className="text-sm font-medium text-neutral-700 underline-offset-4 hover:underline"
      >
        ← Continuar comprando
      </Link>

      <h1 className="mb-6 mt-2 text-2xl font-bold">Seu Carrinho</h1>

      {carrinho.length === 0 ? (
        <div className="rounded-lg bg-white p-10 text-center shadow-sm">
          <p className="text-lg font-semibold">
            Seu carrinho está vazio
          </p>
          <p className="mt-1 text-neutral-600">
            Adicione produtos para começar
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* Lista de itens */}
          <div className="flex flex-1 flex-col gap-3">
            {carrinho.map((item) => (
              <ItemCarrinho 
                key={item.produto.id}
                item={item}
              />
            ))}
          </div>

          {/* Resumo do pedido */}
          <div className="lg:w-80 lg:shrink-0">
            <ResumoPedido 
              carrinho={carrinho}
              total={total}
            />
          </div>
        </div>
      )}
    </section>
  );
}
