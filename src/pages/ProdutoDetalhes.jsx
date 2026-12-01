
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useCallback } from "react";
import useFetch from "../hooks/useFetch";
import { buscarProdutoPorId } from "../services/api";
import { formatarMoeda } from "../utils/formatarMoeda";
import { useCarrinho } from "../context/CarrinhoContext";

export default function ProdutoDetalhes() {
  const { id } = useParams();
  const { carrinho, adicionarAoCarrinho } = useCarrinho();
  
  const buscar = useCallback(() => buscarProdutoPorId(id), [id]);

  const { data, loading, error, recarregar } = useFetch(buscar);

  const itemNoCarrinho = carrinho.find((item) => item.produto.id === data.id);
  const quantidadeNoCarrinho = itemNoCarrinho ? itemNoCarrinho.quantidade : 0;
  const estoqueMaximoAtingido = quantidadeNoCarrinho >= data.estoque;

  if (loading) {
    return <p className="py-16 text-center text-neutral-600">Carregando...</p>
  }

  if(error === 'NOT FOUND') {
    return (
      <div className="mx-auto max-w-md rounded-lg bg-white p-8 text-center shadow-sm">
        <p role="alert" className="mb-4 text-lg font-semibold">Produto não encontrado</p>
        <Link
          to="/"
          className="inline-block rounded-md bg-black px-5 py-2 font-semibold text-amarelo hover:bg-neutral-800"
        >
          Home
        </Link>
      </div>
    )
  }

  if(error) {
    return (
      <div className="mx-auto max-w-md rounded-lg bg-white p-8 text-center shadow-sm">
        <p role="alert" className="mb-4 font-medium text-red-700">Ocorreu um erro inesperado</p>
        <button
          onClick={recarregar}
          className="rounded-md bg-black px-5 py-2 font-semibold text-amarelo hover:bg-neutral-800"
        >
          Tentar novamente
        </button>
      </div>
    )
  }

  return (
    <article className="grid gap-6 rounded-lg bg-white p-6 shadow-sm md:grid-cols-2">
      <div className="flex items-center justify-center overflow-hidden rounded-md bg-neutral-50">
        <img
          src={data.imagem}
          alt={data.nome}
          className="h-full max-h-96 w-full object-cover"
          onError={(e) => {
            if (e.currentTarget.dataset.reserva) return;
            e.currentTarget.dataset.reserva = "true";
            e.currentTarget.src = "https://placehold.co/400x300?text=Sem+imagem";
          }}
        />
      </div>

      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-semibold">{data.nome}</h1>
        <p className="text-4xl font-light">{formatarMoeda(data.preco)}</p>
        <p className="text-neutral-700">{data.descricao}</p>
        <p className="text-sm text-neutral-600">Estoque: {data.estoque}</p>
        <button
          disabled={estoqueMaximoAtingido}
          onClick={() => adicionarAoCarrinho(data)}
          className="rounded-md bg-amarelo px-6 py-3 font-semibold text-black hover:bg-amarelo-escuro disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-500"
        >
          Adicionar ao carrinho
        </button>
        {estoqueMaximoAtingido && (
          <p role="alert" className="text-sm font-medium text-red-700">Estoque máximo atingido</p>
        )}
      </div>
    </article>
  )
}
