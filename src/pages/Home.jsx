
import ProdutoCard from "../components/ProdutoCard.jsx";
import { useCarrinho } from "../context/CarrinhoContext.jsx";
import useFetch from "../hooks/useFetch.js";
import { deletarProduto, listarProdutos } from "../services/api.js";

export default function Home() {
  const { data, loading, error, recarregar } = useFetch(listarProdutos);
  const { removerDoCarrinho } = useCarrinho();

  async function handleExcluir(produto) {
    if (!window.confirm(`Excluir "${produto.nome}"?`)) return;
    
    await deletarProduto(produto.id)

    removerDoCarrinho(produto.id)

    recarregar()
  }

  if (loading) {
    return <p className="py-16 text-center text-neutral-600">Carregando...</p>
  }

  if (error) {
    return (
      <div className="mx-auto max-w-md rounded-lg bg-white p-8 text-center shadow-sm">
        <p role="alert" className="mb-4 font-medium text-red-700">Erro: {error}</p> 
        <button
          onClick={recarregar}
          className="rounded-md bg-black px-5 py-2 font-semibold text-amarelo hover:bg-neutral-800"
        >
          Tentar novamente
        </button>
      </div>
    )
  }

  if (data.length === 0) {
    return <p className="py-16 text-center text-neutral-600">Nenhum produto cadastrado</p>
  }

  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold">Produtos</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((produto) => (
          <ProdutoCard 
            key={produto.id}
            produto={produto}
            excluirProduto={handleExcluir}
          />
        ))}
      </div>
    </section>
  );
}
