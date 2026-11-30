import { useState } from "react";
import { useRef } from "react";

export default function ProdutoCadastro() {
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    preco: "",
    imagem: "",
    estoque: "",
  });
  const [erros, setErros] = useState({});
  const nomeRef = useRef(null);
  const descricaoRef = useRef(null);
  const precoRef = useRef(null);
  const imagemRef = useRef(null);
  const estoqueRef = useRef(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(e) {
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

    console.log("válido!", form); 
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

  return (
    <div>
      <h1>Novo Produto</h1>
      <form noValidate onSubmit={handleSubmit}>
        <label htmlFor="nome">Nome</label>
        <input
          ref={nomeRef}
          type="text"
          id="nome"
          name="nome"
          value={form.nome}
          onChange={handleChange}
        />
        {erros.nome && <p role="alert">{erros.nome}</p>}
        <label htmlFor="descricao">Descrição</label>
        <textarea
          ref={descricaoRef}
          id="descricao"
          name="descricao"
          value={form.descricao}
          onChange={handleChange}
        />
        {erros.descricao && <p role="alert">{erros.descricao}</p>}
        <label htmlFor="preco">Preço</label>
        <input
          ref={precoRef}
          type="number"
          step="0.01"
          id="preco"
          name="preco"
          value={form.preco}
          onChange={handleChange}
        />
        {erros.preco && <p role="alert">{erros.preco}</p>}
        <label htmlFor="imagem">URL da Imagem</label>
        <input
          ref={imagemRef}
          type="url"
          id="imagem"
          name="imagem"
          value={form.imagem}
          onChange={handleChange}
        />
        {erros.imagem && <p role="alert">{erros.imagem}</p>}
        <label htmlFor="estoque">Estoque</label>
        <input
          ref={estoqueRef}
          type="number"
          id="estoque"
          name="estoque"
          value={form.estoque}
          onChange={handleChange}
        />
        {erros.estoque && <p role="alert">{erros.estoque}</p>}
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}
