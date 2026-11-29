import { Link, Outlet } from 'react-router-dom';
import { useCarrinho } from '../context/CarrinhoContext';

export default function Layout() {
    const { totalItens } = useCarrinho();

    return (
        <>
            <header>
                <nav>
                    <Link to="/">Home</Link>
                    <Link to="/carrinho">Carrinho {totalItens}</Link>
                    <Link to="/cadastro">Novo Produto</Link>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>
        </>
    );
}