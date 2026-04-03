////////////////////////////////////////////////////////////
///  Parte Principal
////////////////////////////////////////////////////////////
function adicionarTarefa() {
    let entradaTarefa = document.getElementById("entrada-tarefa").value;
    let entradaData = document.getElementById("entrada-data").value;
    let entradaHora = document.getElementById("entrada-hora").value;

    if (entradaTarefa.trim() === "") {
        alert("Nenhuma tarefa informada!");
        return;
    }

    let tarefa = document.createElement("li");

    tarefa.classList.add("tarefa-principal");

    tarefa.dataset.categoria = categoriaAtual;

    let strData = entradaData ? entradaData.split('-').reverse().join('/') : "";
    let strHora = entradaHora ? ` às ${entradaHora}` : "";
    let textoDataHora = strData ? ` (${strData}${strHora})` : (strHora ? ` (${strHora})` : "");

    tarefa.innerHTML = `
        <div class="titulo-tarefa">
            <strong>${entradaTarefa}</strong>${textoDataHora}
            <span onclick="removerTarefa(this)">❌</span>
        </div>

        <div class="botaoSubItem">
            <input type="text" placeholder="Adicionar" class="entrada-sub">
            <button class="btn-sub" onclick="adicionarSubItem(this)">➕</button>
        </div>

        <ul class="lista-sub"></ul>
    `;

    let entradaSub = tarefa.querySelector(".entrada-sub");
    let botaoSub = tarefa.querySelector(".btn-sub");
    entradaSub.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            botaoSub.click();
        }
    });

    document.getElementById("lista-tarefas").appendChild(tarefa);

    document.getElementById("entrada-tarefa").value = "";
    document.getElementById("entrada-data").value = "";
    document.getElementById("entrada-hora").value = "";
}

function adicionarSubItem(botao) {
    let divControles = botao.parentElement;
    let entradaSub = divControles.querySelector(".entrada-sub");
    let listaSub = divControles.nextElementSibling;

    if (entradaSub.value.trim() === "") return;

    let subItem = document.createElement("li");
    subItem.classList.add("sub-item");
    subItem.innerHTML = `
        <input type="checkbox" onchange="marcarconcluido(this)">
        <span>${entradaSub.value}</span>
    `;

    let checkbox = subItem.querySelector("input[type='checkbox']");

    checkbox.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            checkbox.checked = !checkbox.checked;
            marcarconcluido(checkbox);
        }
    });

    listaSub.appendChild(subItem);
    entradaSub.value = "";
}

function marcarconcluido(checkbox) {
    let span = checkbox.nextElementSibling;
    if (checkbox.checked) {
        span.style.textDecoration = "line-through";
        checkbox.parentElement.classList.add("concluido");
    } else {
        span.style.textDecoration = "none";
        checkbox.parentElement.classList.remove("concluido");
    }
}

function removerTarefa(botaoX) {
    let ItemPai = botaoX.closest(".tarefa-principal");

    let totalSubItens = ItemPai.querySelectorAll(".sub-item").length;
    let concluidos = ItemPai.querySelectorAll(".sub-item.concluido").length;

    if (totalSubItens > 0 && concluidos < totalSubItens) {
        let faltam = totalSubItens - concluidos;
        alert(`Não é possível deletar! Faltam ${faltam} itens para concluir esta tarefa`);
        return;
    }

    ItemPai.remove();
}

/////////////////////////////////////////////////////////
///  Sistema de Perfil
/////////////////////////////////////////////////////////
function criarConta() {
    let nomeDigitado = document.getElementById("nome-usuario").value;
    let emailDigitado = document.getElementById("email-usuario").value;
    let fotoInserida = document.getElementById("foto-usuario").value;

    if (nomeDigitado.trim() === "") {
        alert("Por favor, digite seu nome!");
        return;
    }

    if (emailDigitado.trim() === "") {
        alert("Por favor insira um email!");
        return;
    }

    localStorage.setItem("todo_usuario", nomeDigitado);
    localStorage.setItem("todo_email", emailDigitado);
    localStorage.setItem("toda_foto", fotoInserida);

    document.getElementById("tela-login").style.display = "none"

    atualizarPerfil(nomeDigitado, emailDigitado, fotoInserida);
}

function atualizarPerfil(nomeUsuario, emailUsuario, fotoUsuario) {
    let elementoNome = document.querySelector(".perfil span");
    let elementoMail = document.querySelector(".perfil .email");
    let elementoFoto = document.querySelector(".perfil img");

    elementoNome.innerText = nomeUsuario;

    elementoMail.innerText = emailUsuario;

    if (fotoUsuario && fotoUsuario.trim() !== "") {
        elementoFoto.src = fotoUsuario;
    } else {
        elementoFoto.src = "https://cdn-icons-png.flaticon.com/512/149/149071.png"
    }
}

function verificarLogin() {
    let nomeSalvo = localStorage.getItem("todo_usuario");
    let mailSalvo = localStorage.getItem("todo_email")
    let fotoSalva = localStorage.getItem("toda_foto");

    if (nomeSalvo && mailSalvo) {
        document.getElementById("tela-login").style.display = "none";
        atualizarPerfil(nomeSalvo, mailSalvo, fotoSalva);
    }
}

verificarLogin();

function Logout() {
    localStorage.removeItem("todo_usuario");
    localStorage.removeItem("todo_email");
    localStorage.removeItem("toda_foto");

    window.location.reload()
}

/////////////////////////////////////////////////////////
///  Menu Lateral
/////////////////////////////////////////////////////////
let categoriaAtual = "☀️ Meu Dia";

function configurarMenu() {
    let itensMenu = document.querySelectorAll(".item-menu li");
    let tituloPagina = document.getElementById("titulo");

    itensMenu.forEach(function (itemClicado) {
        itemClicado.addEventListener("click", function () {

            let itemAntigo = document.querySelector(".item-menu li.ativo");
            if (itemAntigo) itemAntigo.classList.remove("ativo");

            itemClicado.classList.add("ativo");
            categoriaAtual = itemClicado.innerText.trim();

            if (tituloPagina) {
                tituloPagina.innerText = categoriaAtual;
            } else {
                alert("Erro: O JavaScript não achou o id='titulo-lista' no HTML!");
            }

            filtrarTarefas();
        });
    });
}

function filtrarTarefas() {
    let todasTarefas = document.querySelectorAll(".tarefa-principal");
    todasTarefas.forEach(function (tarefa) {
        if (tarefa.dataset.categoria !== categoriaAtual) {
            tarefa.classList.add("oculto");
        } else {
            tarefa.classList.remove("oculto");
        }
    });
}

configurarMenu();

function mostrarDataAtual() {
    let elementoData = document.getElementById("data-atual");
    let hoje = new Date();

    let opcoes = { weekday: 'long', day: 'numeric', month: 'long' };
    let dataFormatada = hoje.toLocaleDateString('pt-BR', opcoes);
    dataFormatada = dataFormatada.charAt(0).toUpperCase() + dataFormatada.slice(1);

    elementoData.innerText = dataFormatada;
}

mostrarDataAtual();

///////////////////////////////////////////////////////
/// Add/Del Abas
///////////////////////////////////////////////////////

let minhasAbas = JSON.parse(localStorage.getItem("toda-abas")) || [];

function abaTela(nomeAba) {
    let menuLateral = document.getElementById("menu-lateral");
    let novaAba = document.createElement("li");

    novaAba.innerHTML = `
    <span class="nome-aba">${nomeAba}</span>
    <div class="acoes-aba">
        <button class="btn-editar" title="Renomear">✏️</button>
        <button class="btn-deletar" title="Excluir">🗑️</button>
    </div>
`;

    novaAba.addEventListener("click", function (event) {
        if (event.target.tagName === 'BUTTON') return;

        let tituloPagina = document.getElementById("titulo");
        let itemAntigo = document.querySelector(".item-menu li.ativo");

        if (itemAntigo) itemAntigo.classList.remove("ativo");

        novaAba.classList.add("ativo");

        categoriaAtual = novaAba.querySelector(".nome-aba").innerText.trim();
        if (tituloPagina) tituloPagina.innerText = categoriaAtual;

        filtrarTarefas();
    });

    let entradaNovaAba = document.getElementById("nova-aba");
    entradaNovaAba.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            criarAba();
        }
    });

    let btnEditar = novaAba.querySelector(".btn-editar");
    btnEditar.addEventListener("click", function () {
        let nomeAtual = novaAba.querySelector(".nome-aba").innerText;
        let nomeLimpo = nomeAtual.replace("📁 ", "");
        let novoNome = prompt("Renomear lista para:", nomeLimpo);

        if (novoNome && novoNome.trim() !== "") {
            let novoNomeFormatado = "📁 " + novoNome.trim();
            novaAba.querySelector(".nome-aba").innerText = novoNomeFormatado;

            let index = minhasAbas.indexOf(nomeAtual);
            if (index !== -1) minhasAbas[index] = novoNomeFormatado;
            localStorage.setItem("todo-abas", JSON.stringify(minhasAbas));

            // Corrigido: ".tarefa-principal" com 'c'
            let tarefas = document.querySelectorAll(".tarefa-principal");
            tarefas.forEach(t => {
                if (t.dataset.categoria === nomeAtual) t.dataset.categoria = novoNomeFormatado;
            });

            if (categoriaAtual === nomeAtual) {
                categoriaAtual = novoNomeFormatado;
                document.getElementById("titulo").innerText = categoriaAtual;
            }
        }
    });

    let btnDeletar = novaAba.querySelector(".btn-deletar");
    btnDeletar.addEventListener("click", function () {
        let nomeAtual = novaAba.querySelector(".nome-aba").innerText;

        if (confirm(`Excluir a lista "${nomeAtual}" e todas as tarefas dela?`)) {
            novaAba.remove();

            minhasAbas = minhasAbas.filter(aba => aba !== nomeAtual);
            localStorage.setItem("todo_abas", JSON.stringify(minhasAbas));

            let tarefas = document.querySelectorAll(".tarefa-principal");
            tarefas.forEach(t => {
                if (t.dataset.categoria === nomeAtual) t.remove();
            });

            if (categoriaAtual === nomeAtual) {
                document.querySelector(".item-menu li").click();
            }
        }
    });

    menuLateral.appendChild(novaAba);
}

function criarAba() {
    let entradaAba = document.getElementById("nova-aba");
    let nomeAba = entradaAba.value.trim();

    if (nomeAba === "") return;

    nomeAba = "📁 " + nomeAba;
    abaTela(nomeAba);

    minhasAbas.push(nomeAba);
    localStorage.setItem("todo_abas", JSON.stringify(minhasAbas));

    entradaAba.value = "";
}

function carregarAba() {
    minhasAbas.forEach(function (abaSalva) {
        abaTela(abaSalva);
    });
}

carregarAba();

////////////////////////////////
///  Features
///////////////////////////////////////////////////////

let entradaTarefa = document.getElementById("entrada-tarefa");
entradaTarefa.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        adicionarTarefa();
    }
});