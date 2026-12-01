import { formatarMoeda } from "../utils/formatarMoeda";
import { useCarrinho } from "../context/CarrinhoContext";

export default function ItemCarrinho({ item }) {
  const { aumentarQuantidade, diminuirQuantidade, removerDoCarrinho } =
    useCarrinho();

  const estoqueMaximo = item.quantidade >= item.produto.estoque

  return (
    <div className="flex flex-col gap-4 rounded-lg bg-white p-4 shadow-sm sm:flex-row sm:items-center">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md bg-neutral-50">
        <img
          src={item.produto.imagem}
          alt={item.produto.nome}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex-1">
        <h2 className="font-medium">
          {item.produto.nome}
        </h2>
        <p className="text-sm text-neutral-600">
          {formatarMoeda(item.produto.preco)}
        </p>
        <p className="text-xs text-neutral-500">Máx: {item.produto.estoque}</p>
        {estoqueMaximo && (
          <p role="alert" className="text-sm font-medium text-red-700">
            Estoque máximo atingido
          </p>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center rounded-md border border-neutral-300">
          <button
            onClick={() => diminuirQuantidade(item.produto.id)}
            aria-label={`Diminuir ${item.produto.nome}`}
            className="h-9 w-9 text-lg hover:bg-neutral-100"
          >
            −
          </button>
          <span className="w-10 text-center font-semibold">
            {item.quantidade}
          </span>
          <button
            onClick={() => aumentarQuantidade(item.produto.id)}
            aria-label={`Aumentar ${item.produto.nome}`}
            className="h-9 w-9 text-lg hover:bg-neutral-100"
          >
            +
          </button>
        </div>
        <button
          onClick={() => removerDoCarrinho(item.produto.id)}
          aria-label={`Remover ${item.produto.nome}`}
          className="text-sm font-medium text-red-700 hover:underline"
        >
            Remover do Carrinho
        </button>
      </div>
    </div>
  );
}
