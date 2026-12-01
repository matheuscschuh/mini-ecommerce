import { formatarMoeda } from "../utils/formatarMoeda";
import { Link } from "react-router-dom";

export default function ProdutoCard({ produto, excluirProduto }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg bg-white shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[4/3] bg-neutral-50">
        <img
          src={produto.imagem}
          alt={produto.nome}
          className="h-full w-full object-cover"
          onError={(e) => {
            if (e.currentTarget.dataset.reserva) return;
            e.currentTarget.dataset.reserva = "true";
            e.currentTarget.src = "https://placehold.co/400x300?text=Sem+imagem";
          }}
        />
        {produto.estoque === 0 && (
          <span className="absolute left-3 top-3 rounded bg-neutral-900 px-2 py-1 text-xs font-bold uppercase text-white">
            Esgotado
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 border-t border-neutral-100 p-4">
        <h2 className="text-sm text-neutral-700">{produto.nome}</h2>
        <p className="text-2xl font-light">{formatarMoeda(produto.preco)}</p>

        <div className="mt-auto flex gap-2 pt-2">
          <Link
            to={`/produto/${produto.id}`}
            aria-label={`Ver detalhes de ${produto.nome}`}
            className="flex-1 rounded-md bg-amarelo px-3 py-2 text-center text-sm font-semibold text-black hover:bg-amarelo-escuro"
          >
            Ver detalhes
          </Link>
          <button
            onClick={() => excluirProduto(produto)}
            aria-label={`Excluir ${produto.nome}`}
            className="rounded-md border border-red-600 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
          >
            Excluir
          </button>
        </div>
      </div>
    </article>
  );
}
