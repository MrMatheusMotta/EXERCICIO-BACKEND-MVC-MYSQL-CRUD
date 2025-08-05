// --- CONFIGURAÇÃO DA API ---
// Altere a URL se o seu back-end estiver em outra porta.
const apiUrl = 'http://localhost:3005/produtos';

// --- ELEMENTOS DO DOM ---
const form = document.getElementById('produto-form');
const produtoIdInput = document.getElementById('produto-id');
const nomeInput = document.getElementById('nome');
const precoInput = document.getElementById('preco');
const estoqueInput = document.getElementById('estoque');
const tabelaCorpo = document.getElementById('tabela-corpo');
const btnSalvar = document.getElementById('btn-salvar');
const btnCancelar = document.getElementById('btn-cancelar');

// --- FUNÇÕES DE LÓGICA ---

// Função para buscar todos os produtos e renderizar a tabela
async function fetchProdutos() {
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Erro ao buscar produtos.');
        }
        const produtos = await response.json();
        renderizarTabela(produtos);
    } catch (error) {
        console.error('Falha na requisição:', error);
        tabelaCorpo.innerHTML = `<tr><td colspan="5">Erro ao carregar produtos. Verifique se o backend está rodando.</td></tr>`;
    }
}

// Função para renderizar os dados na tabela
function renderizarTabela(produtos) {
    tabelaCorpo.innerHTML = ''; // Limpa a tabela antes de preencher

    if (produtos.length === 0) {
        tabelaCorpo.innerHTML = `<tr><td colspan="5">Nenhum produto cadastrado.</td></tr>`;
        return;
    }

    produtos.forEach(produto => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${produto.id}</td>
            <td>${produto.nome}</td>
            <td>R$ ${parseFloat(produto.preco).toFixed(2)}</td>
            <td>${produto.estoque}</td>
            <td>
                <button class="btn-acao btn-editar" onclick='prepararEdicao(${JSON.stringify(produto)})'>Editar</button>
                <button class="btn-acao btn-deletar" onclick="deletarProduto(${produto.id})">Deletar</button>
            </td>
        `;
        tabelaCorpo.appendChild(tr);
    });
}

// Função para salvar (criar ou atualizar) um produto
async function salvarProduto(event) {
    event.preventDefault(); // Impede o recarregamento da página

    const produto = {
        nome: nomeInput.value,
        preco: parseFloat(precoInput.value),
        estoque: parseInt(estoqueInput.value)
    };

    const id = produtoIdInput.value;
    const metodo = id ? 'PUT' : 'POST';
    const url = id ? `${apiUrl}/${id}` : apiUrl;

    try {
        const response = await fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(produto)
        });

        if (!response.ok) {
            const erroData = await response.json();
            throw new Error(erroData.erro || `Erro ao ${id ? 'atualizar' : 'criar'} produto.`);
        }
        
        limparFormulario();
        fetchProdutos(); // Atualiza a tabela
    } catch (error) {
        console.error('Falha ao salvar produto:', error);
        alert(`Erro: ${error.message}`);
    }
}

// Função para preparar o formulário para edição
function prepararEdicao(produto) {
    produtoIdInput.value = produto.id;
    nomeInput.value = produto.nome;
    precoInput.value = produto.preco;
    estoqueInput.value = produto.estoque;

    btnSalvar.textContent = 'Atualizar Produto';
    btnCancelar.style.display = 'inline-block';
    window.scrollTo(0, 0); // Rola a página para o topo
}

// Função para limpar e resetar o formulário
function limparFormulario() {
    form.reset();
    produtoIdInput.value = '';
    btnSalvar.textContent = 'Adicionar Produto';
    btnCancelar.style.display = 'none';
}

// Função para deletar um produto
async function deletarProduto(id) {
    if (!confirm('Tem certeza que deseja deletar este produto?')) {
        return;
    }

    try {
        const response = await fetch(`${apiUrl}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const erroData = await response.json();
            throw new Error(erroData.erro || 'Erro ao deletar produto.');
        }

        fetchProdutos(); // Atualiza a tabela
    } catch (error) {
        console.error('Falha ao deletar produto:', error);
        alert(`Erro: ${error.message}`);
    }
}


// --- EVENT LISTENERS ---

// Carrega os produtos quando a página é iniciada
document.addEventListener('DOMContentLoaded', fetchProdutos);

// Event listener para o formulário (Criação e Atualização)
form.addEventListener('submit', salvarProduto);

// Event listener para o botão de cancelar edição
btnCancelar.addEventListener('click', limparFormulario);