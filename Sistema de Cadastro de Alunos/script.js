let alunos = [];
let alunoEditandoId = null;

function salvarAlunos() {
    localStorage.setItem("alunos", JSON.stringify(alunos));
}

function carregarAlunos() {
    let dados = localStorage.getItem("alunos");

    if (dados) {
        alunos = JSON.parse(dados);

        alunos = alunos.map(aluno => ({
            ...aluno,
            id: Number(aluno.id),
            idade: Number(aluno.idade),
            nota: Number(aluno.nota)
        }));
    }

    listar();
}

function cadastrar() {
    let nome = document.getElementById("nome").value.trim().toLowerCase();
    let idade = document.getElementById("idade").value;
    let curso = document.getElementById("curso").value.trim();
    let nota = document.getElementById("nota").value;

    if (!validacaoCadastro())
    return;

    let aluno = {
        id: Date.now(), 
        nome,
        idade,
        curso,
        nota
    };

    alunos.push(aluno);
    salvarAlunos();
    listar();
    limparCadastro();
    atualizarContador();
}

function editar() {
    let novoNome = pegar("nome-alt").value.trim().toLowerCase();
    let novaIdade = pegar("idade-alt").value;
    let novoCurso = pegar("curso-alt").value.trim();
    let novaNota = pegar("nota-alt").value;

    if (!validacaoEdicao()) return;

    let aluno = alunos.find(a => a.id === alunoEditandoId);

    if (!aluno) {
        alert("Aluno não encontrado");
        return;
    }

    aluno.nome = novoNome;
    aluno.idade = novaIdade;
    aluno.curso = novoCurso;
    aluno.nota = novaNota;

    salvarAlunos();
    listar();
    limparEdicao();
    atualizarContador();
    alunoEditandoId = null;

    document.getElementById("modo-edicao").textContent = "";
}

function buscar() {
    let busca = document.getElementById("busca").value;
    let areaBusca = document.getElementById("area-busca");

    areaBusca.textContent = "";

    if (alunos.length === 0) {
        alert("Nenhum aluno cadastrado!");
        return;
    }

    if (busca === "") {
        alert("Campo Busca não preenchido.");
        return;
    }

    let idBusca = Number(busca);

    let alunoEncontrado = alunos.find(aluno => aluno.id === idBusca);

    let p = document.createElement("p");

    if (alunoEncontrado) {
        p.innerHTML = `
            <strong>Aluno Encontrado!</strong><br>
            ID: ${alunoEncontrado.id}<br>
            Nome: ${alunoEncontrado.nome}<br>
            Idade: ${alunoEncontrado.idade}<br>
            Curso: ${alunoEncontrado.curso}<br>
            Nota: ${alunoEncontrado.nota}<br>
        `;
    } else {
        p.textContent = "Aluno não encontrado.";
    }

    areaBusca.appendChild(p);

    document.getElementById("busca").value = "";
}

function remover(id) {
    let index = alunos.findIndex(a => a.id === id);

    if (index === -1) {
        alert("Aluno não encontrado.");
        return;
    }

    if (!confirm("Deseja realmente remover este aluno?")) {
        return;
    }

    alunos.splice(index, 1);
    salvarAlunos();
    listar();
    atualizarContador();
}



function listar() {
    let areaLista = document.getElementById("area-lista");
    let areaBotoes = document.getElementById("botoes-ordenacao");

    areaLista.textContent = "";
    areaBotoes.textContent = "";

    if (alunos.length === 0) {
        areaLista.textContent = "Nenhum aluno cadastrado.";
        return;
    }

    alunos.forEach(aluno => {

        let btnEditar = document.createElement("button");
        let btnRemover = document.createElement("button");
        let cardAluno = document.createElement("div");
        let botoesAluno = document.createElement("div");
        let infoAluno = document.createElement("div");

        let nomeAluno = document.createElement("h3");
        let idadeAluno = document.createElement("p");
        let cursoAluno = document.createElement("h4");
        let notaAluno = document.createElement("p");
        let idAluno = document.createElement("small");


        botoesAluno.className = "botoes-aluno";
        cardAluno.className = "card-aluno";
        infoAluno.className = "info-aluno";
        btnEditar.className = "btn-editar";
        btnRemover.className = "btn-remover";

        nomeAluno.textContent = aluno.nome;
        idadeAluno.textContent = `👤 ${aluno.idade} anos`;
        cursoAluno.textContent = `${aluno.curso}`;
        notaAluno.textContent = `Nota: ${aluno.nota}`;
        idAluno.textContent = `ID: ${aluno.id}`;

        cardAluno.appendChild(nomeAluno);
        infoAluno.appendChild(idadeAluno);
        cardAluno.appendChild(cursoAluno);
        infoAluno.appendChild(notaAluno);
        cardAluno.appendChild(idAluno);

        cardAluno.appendChild(infoAluno);

        btnEditar.textContent = "Editar";
        btnRemover.textContent = "Remover";

        btnEditar.onclick = function () {
            prepararEdicao(aluno.id);
        };

        btnRemover.onclick = function () {
            remover(aluno.id);
        };

        botoesAluno.appendChild(btnEditar);
        botoesAluno.appendChild(btnRemover);
        cardAluno.appendChild(botoesAluno);
        areaLista.appendChild(cardAluno);

    });

    controlarBotõesOrdenacao();
    atualizarContador();
}

function prepararEdicao(id) {
    
    let aluno = alunos.find(aluno => aluno.id === id);
    if (!aluno) return;
    alunoEditandoId = id;

    document.getElementById("id-alt").value = aluno.id;
    document.getElementById("nome-alt").value = aluno.nome;
    document.getElementById("idade-alt").value = aluno.idade;
    document.getElementById("curso-alt").value = aluno.curso;
    document.getElementById("nota-alt").value = aluno.nota;
    
    let info = document.getElementById("modo-edicao");
    info.textContent = `Editando: ${aluno.nome}`;
    
}

function cancelarEdicao() {
    limparEdicao();
    alunoEditandoId = null;
    document.getElementById("modo-edicao").textContent = "";
}

function controlarBotõesOrdenacao() {
    let areaBotoes = document.getElementById("botoes-ordenacao");
    areaBotoes.textContent = "";

    if (alunos.length === 0) return;

    let btnNome = document.createElement("button");
    let btnIdade = document.createElement("button");
    let btnNota = document.createElement("button");

    btnNome.textContent = "Ordenar por Nome";
    btnIdade.textContent = "Ordenar por Idade";
    btnNota.textContent = "Ordenar por Nota";

    btnNome.onclick = ordenarPorNome;
    btnIdade.onclick = ordenarPorIdade;
    btnNota.onclick = ordenarPorNota;

    areaBotoes.appendChild(btnNome);
    areaBotoes.appendChild(btnIdade);
    areaBotoes.appendChild(btnNota);
}



function ordenarPorNome() {
    alunos.sort((a, b) => a.nome.localeCompare(b.nome));
    listar();
}

function ordenarPorIdade() {
    alunos.sort((a, b) => a.idade - b.idade);
    listar();
}

function ordenarPorNota() {
    alunos.sort((a, b) => a.nota - b.nota);
    listar();
}



function validacaoCadastro() {
    let nome = document.getElementById("nome").value.trim();
    let idade = document.getElementById("idade").value;
    let curso = document.getElementById("curso").value.trim();
    let nota = document.getElementById("nota").value;

    if (nome === "") {
        alert("Nome não preenchido");
        return false;
    }

    if (idade === "" || idade <= 0 || idade >= 100) {
        alert("Idade inválida ou não preenchida");
        return false;
    }

    if (curso === "") {
        alert("Curso não preenchido");
        return false;
    }

    if (nota === "" || nota < 0 || nota > 10) {
        alert("Nota inválida ou não preenchida");
        return false;
    }

    return true;
}

function validacaoEdicao() {
    let idBusca = document.getElementById("id-alt").value;
    let novoNome = document.getElementById("nome-alt").value.trim();
    let novaIdade = document.getElementById("idade-alt").value;
    let novoCurso = document.getElementById("curso-alt").value.trim();
    let novaNota = document.getElementById("nota-alt").value;

    if (idBusca === "") {
        alert("Informe o aluno a ser editado");
        return false;
    }

    if (novoNome === "") {
        alert("Novo nome não pode ser vazio");
        return false;
    }

    if (novaIdade === "" || novaIdade <= 0 || novaIdade >= 100) {
        alert("Idade inválida");
        return false;
    }

    if (novoCurso === "") {
        alert("Curso não pode ser vazio");
        return false;
    }

    if (novaNota === "" || novaNota < 0 || novaNota > 10) {
        alert("Nota inválida");
        return false;
    }

    return true;
}


function limparCadastro() {
    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("curso").value = "";
    document.getElementById("nota").value = "";
}

function limparEdicao() {
    document.getElementById("id-alt").value = "";
    document.getElementById("nome-alt").value = "";
    document.getElementById("idade-alt").value = "";
    document.getElementById("curso-alt").value = "";
    document.getElementById("nota-alt").value = "";
}

function atualizarContador() {
    document.getElementById("contador-alunos").textContent =
        `Total de alunos: ${alunos.length}`;
}

function pegar(id) {
    return document.getElementById(id);
}

window.onload = function () {
    carregarAlunos();
    document.getElementById("id-alt").readOnly = true;
};