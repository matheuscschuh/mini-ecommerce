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
      >
        Continuar comprando
      </Link>

      <h2>Seu Carrinho</h2>

      {carrinho.length === 0 ? (
        <div>
          <p>
            Seu carrinho está vazio
          </p>
          <p>
            Adicione produtos para começar
          </p>
        </div>
      ) : (
        <div>
          {/* Lista de itens */}
          <div>
            {carrinho.map((item) => (
              <ItemCarrinho 
                key={item.produto.id}
                item={item}
              />
            ))}
          </div>

          {/* Resumo do pedido */}
          <div>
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