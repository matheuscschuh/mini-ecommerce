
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
    return <p>Carregando...</p>
  }

  if(error === 'NOT FOUND') {
    return (
      <div>
        <p role="alert">Produto não encontrado</p>
        <Link to="/">Home</Link>
      </div>
    )
    
  }

  if(error) {
    return (
      <div>
        <p role="alert">Ocorreu um erro inesperado</p>
        <button onClick={recarregar}>Tentar novamente</button>
      </div>
    )
  }

  return (
    <article>
      <img
        src={data.imagem}
        alt={data.nome}
        onError={(e) => {
          if (e.currentTarget.dataset.reserva) return;
          e.currentTarget.dataset.reserva = "true";
          e.currentTarget.src = "https://placehold.co/400x300?text=Sem+imagem";
        }}
      />
      <h1>{data.nome}</h1>
      <p>{data.descricao}</p>
      <p>{formatarMoeda(data.preco)}</p>
      <p>Estoque: {data.estoque}</p>
      <button
        disabled={estoqueMaximoAtingido}
        onClick={() => adicionarAoCarrinho(data)}
      >
        Adicionar ao carrinho
      </button>
      {estoqueMaximoAtingido && <p role="alert">Estoque máximo atingido</p>}
    </article>
  )
}
