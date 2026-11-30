import { formatarMoeda } from "../utils/formatarMoeda";
import { Link } from "react-router-dom";

export default function ProdutoCard({ produto, excluirProduto }) {
  return (
    <article>
      <img
        src={produto.imagem}
        alt={produto.nome}
        onError={(e) => {
          if (e.currentTarget.dataset.reserva) return;
          e.currentTarget.dataset.reserva = "true";
          e.currentTarget.src = "https://placehold.co/400x300?text=Sem+imagem";
        }}
      />
      <h2>{produto.nome}</h2>
      <p>{formatarMoeda(produto.preco)}</p>
      {produto.estoque === 0 && <span>Esgotado</span>}
      <Link to={`/produto/${produto.id}`}>Ver detalhes</Link>
      <button onClick={() => excluirProduto(produto)}>Excluir</button>
    </article>
  );
}
