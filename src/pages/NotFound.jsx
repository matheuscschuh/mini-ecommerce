import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md rounded-lg bg-white p-10 text-center shadow-sm">
      <p aria-hidden="true" className="mx-auto mb-4 w-fit rounded-md bg-amarelo px-4 py-2 text-5xl font-extrabold">
        404
      </p>
      <h1 className="text-xl font-semibold">Esta página não existe</h1>
      <Link
        to="/"
        className="mt-6 inline-block rounded-md bg-black px-5 py-2 font-semibold text-amarelo hover:bg-neutral-800"
      >
        Voltar para home
      </Link>
    </div>
  )
}
