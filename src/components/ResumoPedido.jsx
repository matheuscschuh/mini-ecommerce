import { formatarMoeda } from "../utils/formatarMoeda";
import { useCarrinho } from "../context/CarrinhoContext";

export default function ResumoPedido({ carrinho, total }) {
    const { limparCarrinho} = useCarrinho();
  return (
    <div className="rounded-lg bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">
        Resumo do Pedido
      </h2>

      <div className="flex flex-col gap-2 text-sm">
        {carrinho.map((item) => (
          <div key={item.produto.id} className="flex justify-between gap-4">
            <span className="text-neutral-600">
              {item.quantidade}× {item.produto.nome}
            </span>
            <span className="shrink-0 font-medium">
              {formatarMoeda(item.produto.preco * item.quantidade)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-between border-t border-neutral-200 pt-4 text-lg font-semibold">
        <span>Total</span>
        <span>
          {formatarMoeda(total)}
        </span>
      </div>

      <button
        onClick={limparCarrinho}
        className="mt-5 w-full rounded-md border border-neutral-900 px-4 py-2 font-semibold hover:bg-neutral-100"
      >
        Limpar Carrinho
      </button>
    </div>
  );
}
