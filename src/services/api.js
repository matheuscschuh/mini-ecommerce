const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const PRODUTOS_ENDPOINT = `${API_BASE_URL}/produtos`;

async function handleResponse(response) {
    if (!response.ok) {
        if (response.status === 404) {
            throw new Error('NOT FOUND');
        }
        throw new Error(`Erro na comunicação com o servidor (Status: ${response.status})`);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

export async function criarProduto(produto) {
    const response = await fetch(PRODUTOS_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(produto)
    });

    return handleResponse(response);
}

export async function listarProdutos() {
    const response = await fetch(PRODUTOS_ENDPOINT);

    return handleResponse(response);
}

export async function buscarProdutoPorId(id) {
    const response = await fetch(`${PRODUTOS_ENDPOINT}/${id}`);

    return handleResponse(response);
}

export async function atualizarProduto(id, produto) {
    const response = await fetch(`${PRODUTOS_ENDPOINT}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(produto)
    });

    return handleResponse(response);
}

export async function deletarProduto(id) {
    const response = await fetch(`${PRODUTOS_ENDPOINT}/${id}`, {
        method: 'DELETE'
    });

    return handleResponse(response);
}