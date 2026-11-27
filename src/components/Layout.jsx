import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
    return (
        <>
            <header>
                <nav>
                    <Link to="/">Home</Link>
                    <Link to="/carrinho">Carrinho</Link>
                    <Link to="/cadastro">Novo Produto</Link>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>
        </>
    );
}