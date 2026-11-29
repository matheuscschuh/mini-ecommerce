import { formatarMoeda } from "../utils/formatarMoeda";
import { useCarrinho } from "../context/CarrinhoContext";

export default function ResumoPedido({ carrinho, total }) {
    const { limparCarrinho} = useCarrinho();
  return (
    <div>
      <h3>
        Resumo do Pedido
      </h3>

      <div>
        {carrinho.map((item) => (
          <div key={item.produto.id}>
            <span>
              {item.quantidade}× {item.produto.nome}
            </span>
            <span>
              {formatarMoeda(item.produto.preco * item.quantidade)}
            </span>
          </div>
        ))}
      </div>

      <div>
        <span>Total</span>
        <span>
          {formatarMoeda(total)}
        </span>
      </div>

      <button
        onClick={limparCarrinho}
      >
        Limpar Carrinho
      </button>
    </div>
  );
}