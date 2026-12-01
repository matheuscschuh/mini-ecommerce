import { Link, Outlet } from 'react-router-dom';
import { useCarrinho } from '../context/CarrinhoContext';

export default function Layout() {
    const { totalItens } = useCarrinho();

    return (
        <div className="flex min-h-screen flex-col">
            <header className="bg-amarelo shadow-sm">
                <nav
                    aria-label="Navegação principal"
                    className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3"
                >
                    <span className="text-xl font-extrabold tracking-tight">
                        Mini E-commerce
                    </span>

                    <div className="flex flex-wrap items-center gap-2 text-sm font-semibold sm:gap-4">
                        <Link to="/" className="rounded px-2 py-1 hover:bg-amarelo-escuro">
                            Home
                        </Link>
                        <Link to="/cadastro" className="rounded px-2 py-1 hover:bg-amarelo-escuro">
                            Novo Produto
                        </Link>
                        <Link
                            to="/carrinho"
                            aria-label={`Carrinho, ${totalItens} itens`}
                            className="flex items-center gap-2 rounded-full bg-black px-4 py-2 text-amarelo hover:bg-neutral-800"
                        >
                            Carrinho
                            <span className="rounded-full bg-amarelo px-2 py-0.5 text-xs font-bold text-black">
                                {totalItens}
                            </span>
                        </Link>
                    </div>
                </nav>
            </header>

            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
                <Outlet />
            </main>
        </div>
    );
}
