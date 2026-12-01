import { useState } from "react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { criarProduto } from "../services/api";

export default function ProdutoCadastro() {
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    preco: "",
    imagem: "",
    estoque: "",
  });
  const [erros, setErros] = useState({});
  const [enviando, setEnviando] = useState(false);  
  const nomeRef = useRef(null);
  const descricaoRef = useRef(null);
  const precoRef = useRef(null);
  const imagemRef = useRef(null);
  const estoqueRef = useRef(null);
  const navigate = useNavigate();
  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const novosErros = validar(); 
    setErros(novosErros); 
    if (Object.keys(novosErros).length > 0) {
      if (novosErros.nome) nomeRef.current.focus();
      else if (novosErros.descricao) descricaoRef.current.focus();
      else if (novosErros.preco) precoRef.current.focus();
      else if (novosErros.imagem) imagemRef.current.focus();
      else if (novosErros.estoque) estoqueRef.current.focus();
      return; 
    }

    setEnviando(true);
    try {
      await criarProduto({...form, preco: Number(form.preco), estoque: Number(form.estoque)})
      navigate("/")
    } 
    catch{
       setErros({ envio: "Não foi possível cadastrar. Tente novamente." });
    }
    finally {
      setEnviando(false);
    }
  }

  function validar() {
    const novosErros = {};

    if (form.nome.trim().length < 3) {
      novosErros.nome = "O nome precisa ter pelo menos 3 caracteres";
    }
    if (form.descricao.trim() === "") {
      novosErros.descricao = "A descrição não pode ser vazia";
    }
    const preco = Number(form.preco);
    if (!(preco > 0)) {
      novosErros.preco = "Você precisa colocar um preço";
    }
    if (
      !(form.imagem.startsWith("https://") || form.imagem.startsWith("http://"))
    ) {
      novosErros.imagem = "Digite uma URL válida";
    }
    const estoque = Number(form.estoque);
    if (form.estoque === "" || !Number.isInteger(estoque) || estoque < 0) {
      novosErros.estoque = "Você precisa colocar estoque para o produto";
    }

    return novosErros;
  }

  // Classes do campo: borda vermelha quando tem erro
  function estiloCampo(temErro) {
    return `w-full rounded-md border px-3 py-2 ${
      temErro ? "border-red-600 bg-red-50" : "border-neutral-300 bg-white"
    }`;
  }

  return (
    <div className="mx-auto max-w-xl rounded-lg bg-white p-6 shadow-sm">
      <h1 className="mb-6 text-2xl font-bold">Novo Produto</h1>
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="nome" className="text-sm font-medium">Nome</label>
          <input
            ref={nomeRef}
            type="text"
            id="nome"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            aria-invalid={Boolean(erros.nome)}
            className={estiloCampo(erros.nome)}
          />
          {erros.nome && <p role="alert" className="text-sm text-red-700">{erros.nome}</p>}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="descricao" className="text-sm font-medium">Descrição</label>
          <textarea
            ref={descricaoRef}
            id="descricao"
            name="descricao"
            rows={3}
            value={form.descricao}
            onChange={handleChange}
            aria-invalid={Boolean(erros.descricao)}
            className={estiloCampo(erros.descricao)}
          />
          {erros.descricao && <p role="alert" className="text-sm text-red-700">{erros.descricao}</p>}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="preco" className="text-sm font-medium">Preço</label>
          <input
            ref={precoRef}
            type="number"
            step="0.01"
            id="preco"
            name="preco"
            value={form.preco}
            onChange={handleChange}
            aria-invalid={Boolean(erros.preco)}
            className={estiloCampo(erros.preco)}
          />
          {erros.preco && <p role="alert" className="text-sm text-red-700">{erros.preco}</p>}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="imagem" className="text-sm font-medium">URL da Imagem</label>
          <input
            ref={imagemRef}
            type="url"
            id="imagem"
            name="imagem"
            placeholder="https://..."
            value={form.imagem}
            onChange={handleChange}
            aria-invalid={Boolean(erros.imagem)}
            className={estiloCampo(erros.imagem)}
          />
          {erros.imagem && <p role="alert" className="text-sm text-red-700">{erros.imagem}</p>}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="estoque" className="text-sm font-medium">Estoque</label>
          <input
            ref={estoqueRef}
            type="number"
            id="estoque"
            name="estoque"
            value={form.estoque}
            onChange={handleChange}
            aria-invalid={Boolean(erros.estoque)}
            className={estiloCampo(erros.estoque)}
          />
          {erros.estoque && <p role="alert" className="text-sm text-red-700">{erros.estoque}</p>}
        </div>

        {erros.envio && (
          <p role="alert" className="rounded-md bg-red-50 p-3 text-sm font-medium text-red-700">
            {erros.envio}
          </p>
        )}
        <button
          type="submit"
          disabled={enviando}
          className="rounded-md bg-amarelo py-3 font-semibold text-black hover:bg-amarelo-escuro disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-500"
        >
          {enviando ? "Enviando..." : "Cadastrar"}
        </button>
      </form>
    </div>
  );
}
