// imports: useParams e Link (react-router-dom), useCallback (react),
//          useFetch, buscarProdutoPorId, formatarMoeda
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useCallback } from "react";
import useFetch from "../hooks/useFetch";
import { buscarProdutoPorId } from "../services/api";
import { formatarMoeda } from "../utils/formatarMoeda";

export default function ProdutoDetalhes() {
  // 1. pegar o id com useParams
  const { id } = useParams();
  // 2. criar a função de busca com useCallback, dependendo do id
 
  const buscar = useCallback(() => buscarProdutoPorId(id), [id]);
  

  // 3. chamar o useFetch com essa função
  //    (dica: renomear data para produto deixa o resto mais legível)
  const { data, loading, error, recarregar } = useFetch(buscar);

  // 4. se estiver carregando → "Carregando..."
  if (loading) {
    return <p>Carregando...</p>
  }

  // 5. se o erro for 'NOT FOUND' →
  //    "Produto não encontrado" + Link para a Home
  if(error === 'NOT FOUND') {
    return (
      <div>
        <p role="alert">Produto não encontrado</p>
        <Link to="/">Home</Link>
      </div>
    )
    
  }

  // 6. se for outro erro →
  //    mensagem + botão "Tentar novamente" (igual à Home)
  if(error) {
    return (
      <div>
        <p role="alert">Ocorreu um erro inesperado</p>
        <button onClick={recarregar}>Tentar novamente</button>
      </div>
    )
  }

  // 7. se chegou aqui, tem produto:
  //    imagem, nome, descrição, preço formatado e estoque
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
    </article>
  )
}
