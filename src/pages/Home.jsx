// imports: o useFetch e o listarProdutos
import ProdutoCard from "../components/ProdutoCard.jsx";
import useFetch from "../hooks/useFetch.js";
import { listarProdutos } from "../services/api.js";

export default function Home() {
  // 1. chamar o useFetch com listarProdutos
  //    e pegar data, loading, error e recarregar
  const { data, loading, error, recarregar } = useFetch(listarProdutos);

  // 2. se estiver carregando:
  //    return um <p> "Carregando..."
  if (loading) {
    return <p>Carregando...</p>
  }

  // 3. se tiver erro:
  //    return um bloco com:
  //    - a mensagem do erro
  //    - um <button> "Tentar novamente" que chama recarregar
  if (error) {
    return (
      <div>
        <p role="alert">Erro: {error}</p> 
        <button onClick={recarregar}>Tentar novamente</button>
      </div>
    )
  }
  // 4. se a lista estiver vazia:
  //    return um <p> "Nenhum produto cadastrado"
  if (data.length === 0) {
    return <p>Nenhum produto cadastrado</p>
  }

  // 5. se chegou até aqui, tem produtos:
  return (
    <section>
      <h1>Produtos</h1>
      <ul>
        {data.map((produto) => (
          <ProdutoCard 
            key={produto.id}
            produto={produto}
          />
        ))}
      </ul>
    </section>
  );
}