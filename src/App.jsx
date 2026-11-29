
import { BrowserRouter } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Carrinho from './pages/Carrinho.jsx';
import NotFound from './pages/NotFound.jsx';
import ProdutoCadastro from './pages/ProdutoCadastro.jsx';
import ProdutoDetalhes from './pages/ProdutoDetalhes.jsx';
import CarrinhoProvider from './context/CarrinhoContext.jsx';


function App() {
  return (
  <CarrinhoProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="produto/:id" element={<ProdutoDetalhes />} />
          <Route path="carrinho" element={<Carrinho />} />
          <Route path="cadastro" element={<ProdutoCadastro />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </CarrinhoProvider>
);
}

export default App
