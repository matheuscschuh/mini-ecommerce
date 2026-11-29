import { formatarMoeda } from "../utils/formatarMoeda";
import { useCarrinho } from "../context/CarrinhoContext";

export default function ItemCarrinho({ item }) {
  const { aumentarQuantidade, diminuirQuantidade, removerDoCarrinho } =
    useCarrinho();

  return (
    <div>
      <div>
        <img
          src={item.produto.imagem}
          alt={item.produto.nome}
          
        />
      </div>

      <div>
        <h3>
          {item.produto.nome}
        </h3>
        <p>
          {formatarMoeda(item.produto.preco)}
        </p>
      </div>

      <div>
        <p>Máx: {item.produto.estoque}</p>
      </div>

      <div>
        <button
          onClick={() => diminuirQuantidade(item.produto.id)}
          aria-label={`Diminuir ${item.produto.nome}`}
        >
          −
        </button>
        <span>
          {item.quantidade}
        </span>
        <button
          onClick={() => aumentarQuantidade(item.produto.id)}
          aria-label={`Aumentar ${item.produto.nome}`}
        >
          +
        </button>
        <button
          onClick={() => removerDoCarrinho(item.produto.id)}
          aria-label={`Remover ${item.produto.nome}`}
        >
            Remover do Carrinho
        </button>
      </div>
    </div>
  );
}