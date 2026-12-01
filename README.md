# 🛒 Mini E-commerce

Loja virtual de periféricos de informática feita com **React**, consumindo uma API simulada com **JSON Server**. Dá para navegar pelos produtos, ver os detalhes de cada um, montar um carrinho que respeita o estoque, cadastrar novos produtos e excluir os existentes.

![Home com produto esgotado](docs/capturas/01-home-esgotado.png)

> Projeto desenvolvido individualmente para a disciplina de Aplicações Front-end (ADS – ULBRA Torres).

---

## ✨ Funcionalidades

- **Listagem de produtos** com imagem, nome, preço, selo de **esgotado** (estoque 0) e imagem reserva caso o link quebre
- **Página de detalhes** (`/produto/:id`) com descrição, preço, estoque e botão de adicionar ao carrinho
- **Carrinho global** com Context API: aumentar, diminuir, remover, limpar, subtotal por item e total do pedido
- **Regras de estoque**
  - produto com estoque 0 não entra no carrinho
  - a quantidade no carrinho nunca passa do estoque (botão desabilitado e aviso "Estoque máximo atingido")
  - a quantidade nunca fica abaixo de 1 (para tirar o item, usa-se "Remover")
  - excluir um produto também remove ele do carrinho
- **Cadastro de produto** (`/cadastro`) com validação de todos os campos, mensagem embaixo de cada campo e foco automático no primeiro campo inválido
- **Exclusão de produto** com confirmação
- **Estados de tela**: carregando, erro com botão "Tentar novamente", lista vazia, produto não encontrado e página 404
- **Layout responsivo** (celular, tablet e desktop) e cuidados de **acessibilidade**: labels nos campos, `alt` nas imagens, foco visível no teclado e mensagens com `role="alert"`
- Carrinho salvo no **localStorage**, para não se perder ao recarregar a página

## 🧰 Tecnologias

| Tecnologia | Versão |
|---|---|
| React | 19.3.1 |
| Vite | 8.4.0 |
| React Router DOM | 7.18.7 |
| Tailwind CSS | 4.3.5 |
| JSON Server | 0.17.4 (versão fixa) |
| JavaScript | ES Modules |

As requisições usam apenas o **`fetch` nativo**, sem bibliotecas como axios.

## ▶️ Como rodar

Pré-requisitos: **Node.js 20 ou superior** e **Git**.

```bash
# 1. clonar o repositório
git clone https://github.com/matheuscschuh/mini-ecommerce.git
cd mini-ecommerce

# 2. instalar as dependências
npm install

# 3. em um terminal: subir a API (JSON Server na porta 3000)
npm run server

# 4. em outro terminal: subir o front-end (Vite na porta 5173)
npm run dev
```

Depois é só abrir **http://localhost:5173**. A API fica disponível em **http://localhost:3000/produtos**.

> O JSON Server altera o `db.json` de verdade ao cadastrar ou excluir. Para voltar aos produtos originais: `git restore db.json`.

## 📁 Estrutura de pastas

```
mini-ecommerce/
├── db.json                 # "banco de dados" da API simulada
├── docs/capturas/            # capturas de tela usadas neste README
└── src/
    ├── components/         # Layout, ProdutoCard, ItemCarrinho, ResumoPedido
    ├── context/            # CarrinhoContext (Provider + hook useCarrinho)
    ├── hooks/              # useFetch (hook customizado de busca)
    ├── pages/              # Home, ProdutoDetalhes, Carrinho, ProdutoCadastro, NotFound
    ├── services/           # api.js: única parte do projeto que faz fetch
    ├── utils/              # formatarMoeda
    ├── App.jsx             # rotas
    └── main.jsx
```

## 🧭 Rotas e navegação

| Rota | Página | O que faz |
|---|---|---|
| `/` | Home | lista os produtos |
| `/produto/:id` | ProdutoDetalhes | mostra um produto (id lido com `useParams`) |
| `/carrinho` | Carrinho | itens, quantidades e total |
| `/cadastro` | ProdutoCadastro | formulário de novo produto |
| `*` | NotFound | página 404 com link para a Home |

Todas as rotas ficam dentro de um **Layout** com `<Outlet />`: o cabeçalho (Home, Novo Produto e Carrinho com o contador de itens) aparece em todas as páginas, e só o conteúdo troca conforme a URL.

Fluxo principal: **Home → Ver detalhes → Adicionar ao carrinho → Carrinho**. Pelo cabeçalho também se chega ao **Novo Produto**, que ao salvar volta para a Home com `useNavigate`.

## 🛒 Context API (carrinho)

O carrinho é um estado global criado em `src/context/CarrinhoContext.jsx`.

- **Como foi construído:** `createContext` + um componente `CarrinhoProvider`, que envolve toda a aplicação no `App.jsx`. Os componentes acessam o carrinho pelo hook customizado **`useCarrinho()`**.
- **O que guarda:** uma lista de itens no formato `{ produto, quantidade }`. O produto inteiro fica salvo para que o carrinho saiba o preço e o **estoque** de cada item.
- **Funções oferecidas:** `adicionarAoCarrinho`, `aumentarQuantidade`, `diminuirQuantidade`, `removerDoCarrinho`, `limparCarrinho` e o valor calculado `totalItens`. As regras de estoque ficam dentro dessas funções, valendo de qualquer lugar que as chame.
- **Persistência:** o carrinho é lido do `localStorage` ao abrir o site e salvo sempre que muda.
- **Quem usa:**
  - `Layout`: `totalItens` (contador no cabeçalho)
  - `ProdutoDetalhes`: `carrinho` e `adicionarAoCarrinho`
  - `Carrinho`: `carrinho` (lista e total)
  - `ItemCarrinho`: `aumentarQuantidade`, `diminuirQuantidade` e `removerDoCarrinho`
  - `ResumoPedido`: `limparCarrinho`
  - `Home`: `removerDoCarrinho` (ao excluir um produto)

## 🔌 Uso da API

O endereço da API fica em **um único lugar** (`src/services/api.js`), e só esse arquivo chama `fetch`. Os componentes usam as funções do serviço.

| Função | Método | Endpoint |
|---|---|---|
| `listarProdutos()` | GET | `/produtos` |
| `buscarProdutoPorId(id)` | GET | `/produtos/:id` |
| `criarProduto(produto)` | POST | `/produtos` |
| `atualizarProduto(id, produto)` | PUT | `/produtos/:id` |
| `deletarProduto(id)` | DELETE | `/produtos/:id` |

Exemplos:

```js
// GET: listar
const produtos = await listarProdutos();

// POST: cadastrar (preço e estoque convertidos para número)
await criarProduto({ nome: "Mouse", descricao: "Sem fio", preco: 89.9, imagem: "https://...", estoque: 5 });

// PUT: substituir o produto inteiro
await atualizarProduto(3, { nome: "Headset", descricao: "...", preco: 299.9, imagem: "https://...", estoque: 4 });

// DELETE: excluir
await deletarProduto(3);
```

> A função de PUT existe no serviço, mas a página de edição não faz parte do escopo individual.

**Erros e carregamento**

- A função `handleResponse` confere cada resposta: se for **404**, lança o erro `NOT FOUND` (usado para mostrar "Produto não encontrado"); qualquer outro status de erro gera uma mensagem genérica; se der certo, devolve o JSON.
- O hook **`useFetch`** controla `data`, `loading` e `error`, oferece a função `recarregar` (botão "Tentar novamente") e tem **cleanup** no `useEffect`, que ignora respostas de buscas antigas quando a página muda.

## ✅ Validações do cadastro

| Campo | Regra |
|---|---|
| Nome | obrigatório, pelo menos 3 caracteres |
| Descrição | obrigatória |
| Preço | número maior que zero (use ponto para centavos, ex.: `1999.90`) |
| URL da imagem | obrigatória, começando com `http://` ou `https://` |
| Estoque | número inteiro, maior ou igual a zero |

Os erros aparecem embaixo de cada campo, bloqueiam o envio e o foco vai para o primeiro campo inválido (`useRef`). Durante o envio, o botão fica desabilitado; em caso de falha, os dados digitados são mantidos.

## 🧠 Decisões técnicas e dificuldades

- **JSON Server 0.17.4:** usei a versão estável, com a versão fixa no `package.json`, como o enunciado pede. Nela os ids dos produtos são números; nas versões 1.x (beta) eles viram texto, o que poderia quebrar a comparação de ids no carrinho.
- **Produto inteiro no carrinho:** cada item guarda o produto completo, e não só o id. Assim fica fácil acessar nome, preço e imagem na tela do carrinho, e principalmente o **estoque**, que é usado nas regras de quantidade máxima.
- **Maiores dificuldades:** o `useRef` (foco no primeiro campo inválido do formulário) e o `useCallback` (para a busca da página de detalhes não entrar em loop) foram as partes mais difíceis, porque eu nunca tinha usado nenhum dos dois. Precisei pesquisar e testar até entender como encaixá-los no projeto.
- **Reaproveitamento:** usei como base um projeto pessoal de e-commerce (o Context do carrinho) e o projeto da AP2 (o hook `useFetch`). Isso me ajudou a entender mais rápido o que precisava ser feito, adaptando o código para as regras de estoque e para o CRUD desta avaliação.

## 🤖 Uso de ferramentas de IA


- **Claude:** usado como mentor durante o desenvolvimento, para explicar conceitos (Context API, React Router, `useEffect` com cleanup, `useRef`, validação de formulários), revisar o código que eu escrevia e apontar erros. A **estilização com Tailwind** e a montagem deste README foram feitas com a ajuda dele.
- Toda a lógica da aplicação (serviço da API, hook `useFetch`, regras do carrinho, páginas e validações) foi escrita por mim, com revisão da IA.

## ⭐ Opcionais

- Carrinho salvo no `localStorage` (a revalidação com a API ao carregar ainda não foi implementada)

## 📸 Capturas de tela

**1. Home com produto esgotado**
![Home com produto esgotado](docs/capturas/01-home-esgotado.png)

**2. Home no celular**
![Home no celular](docs/capturas/02-home-mobile.png)

**3. Detalhes do produto**
![Detalhes do produto](docs/capturas/03-detalhes.png)

**4. Cadastro com dados válidos**
![Cadastro válido](docs/capturas/04-cadastro-valido.png)

**5. Cadastro com erros de validação**
![Cadastro com erros](docs/capturas/05-cadastro-erros.png)

**6. Confirmação de exclusão**
![Confirmação de exclusão](docs/capturas/06-exclusao.png)

**7. Carrinho com itens**
![Carrinho com itens](docs/capturas/07-carrinho.png)

**8. Carrinho no estoque máximo**
![Carrinho no estoque máximo](docs/capturas/08-carrinho-estoque-maximo.png)

**9. Erro com a API desligada**
![Erro com a API fora do ar](docs/capturas/09-erro-api.png)

**10. Página 404**
![Página 404](docs/capturas/10-404.png)

---

Fotos dos produtos: [Unsplash](https://unsplash.com) (uso gratuito).
