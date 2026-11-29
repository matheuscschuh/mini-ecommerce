
import ProdutoCard from "../components/ProdutoCard.jsx";
import useFetch from "../hooks/useFetch.js";
import { listarProdutos } from "../services/api.js";

export default function Home() {
  const { data, loading, error, recarregar } = useFetch(listarProdutos);

  if (loading) {
    return <p>Carregando...</p>
  }

  if (error) {
    return (
      <div>
        <p role="alert">Erro: {error}</p> 
        <button onClick={recarregar}>Tentar novamente</button>
      </div>
    )
  }

  if (data.length === 0) {
    return <p>Nenhum produto cadastrado</p>
  }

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