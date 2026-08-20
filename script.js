class GerenciadorConvidados {
    constructor(limiteMaximo = 10) {
        this.lista = [];
        this.limiteMaximo = limiteMaximo;
    }

    adicionar(nome) {
        if (this.lista.length >= this.limiteMaximo) {
            return { sucesso: false, mensagem: "A lista está cheia! Não é possível cadastrar mais de 10 convidados." };
        }
        this.lista.push(nome);
        return { sucesso: true, mensagem: `Convidado "${nome}" cadastrado com sucesso!` };
    }

    remover(nome) {
        const index = this.lista.findIndex(item => item.toLowerCase() === nome.toLowerCase());
        if (index !== -1) {
            const nomeRemovido = this.lista.splice(index, 1)[0];
            return { sucesso: true, mensagem: `Convidado "${nomeRemovido}" foi removido com sucesso.` };
        }
        return { sucesso: false, mensagem: `O nome "${nome}" não foi encontrado na lista.` };
    }

    obterLista() {
        return [...this.lista];
    }
}

// Instância do Gerenciador
const gerenciador = new GerenciadorConvidados(10);

// Elementos DOM
const formConvidado = document.getElementById('form-convidado');
const inputNome = document.getElementById('nome');
const btnExibir = document.getElementById('btn-exibir');
const btnRemover = document.getElementById('btn-remover');

const painelLista = document.getElementById('painel-lista');
const listaOrdenada = document.getElementById('lista-ordenada');
const qtdConvidados = document.getElementById('qtd-convidados');

// Cadastrar Convidado
formConvidado.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = inputNome.value.trim();
    if (!nome) return;

    const resultado = gerenciador.adicionar(nome);

    if (!resultado.sucesso) {
        alert(resultado.mensagem);
    } else {
        inputNome.value = '';
        atualizarExibicao();
    }
});

// Remover Convidado ao Clicar em "Remover Convidado"
btnRemover.addEventListener('click', () => {
    if (gerenciador.obterLista().length === 0) {
        alert("A lista está vazia. Não há convidados para remover.");
        return;
    }

    const nomeParaRemover = prompt("Qual nome você deseja remover da lista?");
    
    if (nomeParaRemover && nomeParaRemover.trim() !== '') {
        const resultado = gerenciador.remover(nomeParaRemover.trim());
        alert(resultado.mensagem);
        atualizarExibicao();
    }
});

// Exibir/Atualizar Convidados ao Clicar em "Convidados"
btnExibir.addEventListener('click', () => {
    painelLista.classList.remove('oculto');
    renderizarLista();
});

// Atualiza o painel caso esteja visível
function atualizarExibicao() {
    if (!painelLista.classList.contains('oculto')) {
        renderizarLista();
    }
}

// Renderiza a lista ordenada no DOM
function renderizarLista() {
    const convidados = gerenciador.obterLista();
    qtdConvidados.textContent = convidados.length;
    listaOrdenada.innerHTML = '';

    if (convidados.length === 0) {
        listaOrdenada.innerHTML = '<li><em>Nenhum convidado cadastrado.</em></li>';
        return;
    }

    convidados.forEach(nome => {
        const li = document.createElement('li');
        li.textContent = nome;
        listaOrdenada.appendChild(li);
    });
}