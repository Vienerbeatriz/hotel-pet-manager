
import supabase from "./supabase.js";

const CLIENT_KEY = "hotelPetClientes";
const PET_KEY = "hotelPetAnimais";

const AGENDA_KEY = "petsitterAgendaBanho";
const PRECOS_KEY = "petsitterPrecosBanho";
const FUNCOES_BANHO_KEY = "petsitterFuncoesBanho";
const CHAVE_FUNCIONARIOS = "petsitterFuncionarios";
const CHAVE_REGISTROS_FUNCIONARIOS = "petsitterRegistrosFuncionarios";

const funcionarioSelect = document.getElementById("agendaFuncionario");

const agendaForm = document.getElementById("agendaForm");
const agendaCards = document.getElementById("agendaCards");

const tutorSelect = document.getElementById("agendaTutor");
const petSelect = document.getElementById("agendaPet");

const porteInfo = document.getElementById("agendaPorteInfo");
let porteSelecionado = "";

const profissionalInput = document.getElementById("agendaProfissional");
const diasComPetInput = document.getElementById("agendaDiasComPet");
const tipoDiariaInput = document.getElementById("agendaTipoDiaria");
const descricaoDiariaInput = document.getElementById("agendaDescricaoDiaria");
const tipoComissaoInput = document.getElementById("agendaTipoComissao");
const valorComissaoInput = document.getElementById("agendaValorComissao");
const tipoPeloSelect = document.getElementById("agendaTipoPelo");
const valorInput = document.getElementById("agendaValor");
const tipoDescontoInput = document.getElementById("agendaTipoDesconto");
const valorDescontoInput = document.getElementById("agendaValorDesconto");

const cadastroFuncoesForm = document.getElementById("cadastroFuncoesForm");
const nomeFuncaoInput = document.getElementById("nomeFuncaoBanho");
const precoFuncaoInput = document.getElementById("precoFuncaoBanho");
const listaFuncoesBanho = document.getElementById("listaFuncoesBanho");
const funcoesPersonalizadasAgendamento = document.getElementById("funcoesPersonalizadasAgendamento");

const servicosSelecionados = {
    banho: document.getElementById("servicoBanho"),
    shampoo: document.getElementById("servicoShampoo"),
    hidratacao: document.getElementById("servicoHidratacao"),
    tosa: document.getElementById("servicoTosa"),
    corteTesoura: document.getElementById("servicoCorteTesoura"),
    corteMaquina: document.getElementById("servicoCorteMaquina"),
    desembolo: document.getElementById("servicoDesembolo"),
    transporte: document.getElementById("servicoTransporte")
};

const avisoConfigPrecos = document.getElementById("avisoConfigPrecos");

const filtroData = document.getElementById("filtroData");
const filtroStatus = document.getElementById("filtroStatus");
const filtroBusca = document.getElementById("filtroBusca");

const formaPagamentoInput = document.getElementById("agendaFormaPagamento");
const bancoPagamentoInput = document.getElementById("agendaBancoPagamento");
const grupoParcelas = document.getElementById("grupoParcelas");
const parcelasInput = document.getElementById("agendaParcelas");

const camposPrecos = {
    banho: {
        pequenoCurto: "banhoPequenoCurto",
        pequenoLongo: "banhoPequenoLongo",
        medioCurto: "banhoMedioCurto",
        medioLongo: "banhoMedioLongo",
        grandeCurto: "banhoGrandeCurto",
        grandeLongo: "banhoGrandeLongo",
        shampoo: "shampooMedicinal"
    },
    hidratacao: {
        pequeno: "hidratacaoPequeno",
        medio: "hidratacaoMedio",
        grande: "hidratacaoGrande"
    },
    tosa: {
        pequeno: "tosaPequeno",
        medio: "tosaMedio",
        grande: "tosaGrande"
    },
    corteTesoura: {
        pequeno: "corteTesouraPequeno",
        medio: "corteTesouraMedio",
        grande: "corteTesouraGrande"
    },
    corteMaquina: {
        pequeno: "corteMaquinaPequeno",
        medio: "corteMaquinaMedio",
        grande: "corteMaquinaGrande"
    },
    desembolo: {
        pequeno: "desemboloPequeno",
        medio: "desemboloMedio",
        grande: "desemboloGrande"
    },
    transporte: { taxa: "transporte" }
};

const precosPadrao = {
    banho: {
        pequenoCurto: 55,
        pequenoLongo: 65,
        medioCurto: 75,
        medioLongo: 85,
        grandeCurto: 95,
        grandeLongo: 105,
        shampoo: 10
    },
    hidratacao: {
        pequeno: 15,
        medio: 25,
        grande: 35
    },
    tosa: {
        pequeno: 20,
        medio: 30,
        grande: 40
    },
    corteTesoura: {
        pequeno: 0,
        medio: 0,
        grande: 0
    },
    corteMaquina: {
        pequeno: 0,
        medio: 0,
        grande: 0
    },
    desembolo: {
        pequeno: 15,
        medio: 25,
        grande: 35
    },
    transporte: { taxa: 10 }
};

// ==============================
// AMPLIAR FOTOS
// ==============================

let modalFotoBanho = null;

function criarModalFotoBanho() {
    if (modalFotoBanho) return;

    modalFotoBanho = document.createElement("div");
    modalFotoBanho.className = "foto-pet-modal";
    modalFotoBanho.setAttribute("aria-hidden", "true");

    const conteudo = document.createElement("div");
    conteudo.className = "foto-pet-modal-conteudo";

    const botaoFechar = document.createElement("button");
    botaoFechar.className = "foto-pet-modal-fechar";
    botaoFechar.type = "button";
    botaoFechar.textContent = "×";
    botaoFechar.setAttribute("aria-label", "Fechar imagem");

    const imagem = document.createElement("img");
    imagem.className = "foto-pet-modal-imagem";
    imagem.alt = "Foto ampliada do pet";

    conteudo.append(botaoFechar, imagem);
    modalFotoBanho.appendChild(conteudo);
    document.body.appendChild(modalFotoBanho);

    botaoFechar.addEventListener("click", fecharFotoBanho);

    modalFotoBanho.addEventListener("click", evento => {
        if (evento.target === modalFotoBanho) {
            fecharFotoBanho();
        }
    });
}

function abrirFotoBanho(src, nome) {
    if (!src || src.includes("logo-petsitter-transparente.png")) return;

    criarModalFotoBanho();

    const imagem = modalFotoBanho.querySelector(
        ".foto-pet-modal-imagem"
    );

    imagem.src = src;
    imagem.alt = `Foto ampliada de ${nome || "pet"}`;

    modalFotoBanho.classList.add("ativo");
    modalFotoBanho.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

function fecharFotoBanho() {
    if (!modalFotoBanho) return;

    modalFotoBanho.classList.remove("ativo");
    modalFotoBanho.setAttribute("aria-hidden", "true");

    modalFotoBanho.querySelector(
        ".foto-pet-modal-imagem"
    ).src = "";

    document.body.style.overflow = "";
}

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        fecharFotoBanho();
    }
});

// ==============================
// ARMAZENAMENTO
// ==============================

function carregarDados(chave, padrao = []) {
    try {
        return JSON.parse(localStorage.getItem(chave)) ?? padrao;
    } catch {
        return padrao;
    }
}

let clientes = [];
let pets = [];
let agendamentos = carregarDados(AGENDA_KEY);
let precos = carregarDados(PRECOS_KEY, precosPadrao);

let funcoesBanho = carregarDados(FUNCOES_BANHO_KEY, []);

if (!Array.isArray(clientes)) clientes = [];
if (!Array.isArray(pets)) pets = [];
if (!Array.isArray(agendamentos)) agendamentos = [];
if (!Array.isArray(funcoesBanho)) funcoesBanho = [];

function salvarAgendamentos() {
    try {
        localStorage.setItem(AGENDA_KEY, JSON.stringify(agendamentos));
        return true;
    } catch (erro) {
        console.error(erro);
        alert("Não foi possível salvar os agendamentos.");
        return false;
    }
}

function salvarPrecosStorage() {
    try {
        localStorage.setItem(PRECOS_KEY, JSON.stringify(precos));
        return true;
    } catch (erro) {
        console.error(erro);
        alert("Não foi possível salvar a tabela de preços.");
        return false;
    }
}

function salvarFuncoesBanho() {
    try {
        localStorage.setItem(
            FUNCOES_BANHO_KEY,
            JSON.stringify(funcoesBanho)
        );
        return true;
    } catch (erro) {
        console.error("Erro ao salvar funções:", erro);
        alert("Não foi possível salvar as funções cadastradas.");
        return false;
    }
}

function carregarFuncionariosAgenda() {
    try {
        const dados = JSON.parse(localStorage.getItem(CHAVE_FUNCIONARIOS));
        return Array.isArray(dados) ? dados : [];
    } catch {
        return [];
    }
}

function atualizarSelectFuncionarios() {
    if (!funcionarioSelect) return;

    const selecionado = funcionarioSelect.value;
    const funcionarios = carregarFuncionariosAgenda();

    funcionarioSelect.innerHTML =
        '<option value="">Selecione um funcionário (opcional)</option>';

    funcionarios.forEach(funcionario => {
        const opcao = document.createElement("option");
        opcao.value = String(funcionario.id);
        opcao.textContent = funcionario.nome;
        funcionarioSelect.appendChild(opcao);
    });

    if (funcionarios.some(item => String(item.id) === String(selecionado))) {
        funcionarioSelect.value = selecionado;
    }
}

function registrarComissaoFuncionario(item, setor, origemTipo) {
    const funcionarioId = item.funcionarioId;

    if (
        funcionarioId === undefined ||
        funcionarioId === null ||
        funcionarioId === ""
    ) {
        return true;
    }

    const funcionarios = carregarFuncionariosAgenda();

    const funcionario = funcionarios.find(
        registro => String(registro.id) === String(funcionarioId)
    );

    if (!funcionario) {
        alert("O funcionário selecionado não está mais cadastrado. Atualize a página e selecione novamente.");
        return false;
    }

    let registros = [];

    try {
        const salvos = JSON.parse(
            localStorage.getItem(CHAVE_REGISTROS_FUNCIONARIOS)
        );

        registros = Array.isArray(salvos) ? salvos : [];
    } catch {
        registros = [];
    }

    const valorServico = Math.max(0, Number(item.valor) || 0);
    const porcentagem = Math.min(
        100,
        Math.max(0, Number(funcionario.comissao) || 0)
    );

    const valorComissao = valorServico * (porcentagem / 100);
    const idRegistro = `${origemTipo}-${item.id}`;

    const novoRegistro = {
        id: idRegistro,
        funcionarioId: funcionario.id,
        funcionarioNome: funcionario.nome,
        data: item.data,
        setor,
        valorServico,
        comissaoPorcentagem: porcentagem,
        valorComissao,
        origemTipo,
        origemId: String(item.id)
    };

    registros = registros.filter(
        registro => String(registro.id) !== idRegistro
    );

    registros.push(novoRegistro);

    try {
        localStorage.setItem(
            CHAVE_REGISTROS_FUNCIONARIOS,
            JSON.stringify(registros)
        );
        return true;
    } catch (erro) {
        console.error("Erro ao registrar comissão do funcionário:", erro);
        alert("O agendamento foi salvo, mas não foi possível registrar a comissão em Financeiro > Funcionários.");
        return false;
    }
}

function excluirRegistroFuncionarioVinculado(item, origemTipo) {
    let registros = [];

    try {
        const salvos = JSON.parse(
            localStorage.getItem(CHAVE_REGISTROS_FUNCIONARIOS)
        );

        registros = Array.isArray(salvos) ? salvos : [];
    } catch {
        return;
    }

    registros = registros.filter(registro =>
        !(
            registro.origemTipo === origemTipo &&
            String(registro.origemId) === String(item.id)
        )
    );

    localStorage.setItem(
        CHAVE_REGISTROS_FUNCIONARIOS,
        JSON.stringify(registros)
    );
}

// ==============================
// FORMATAÇÃO
// ==============================

function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function formatarData(data) {
    if (!data) return "-";

    const partes = data.split("-");

    if (partes.length !== 3) return data;

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function obterDataLocalHoje() {
    const hoje = new Date();

    return [
        hoje.getFullYear(),
        String(hoje.getMonth() + 1).padStart(2, "0"),
        String(hoje.getDate()).padStart(2, "0")
    ].join("-");
}

function obterNomeServico(servico) {
    const nomes = {
        banho: "Banho",
        shampoo: "Shampoo medicinal",
        hidratacao: "Hidratação",
        tosa: "Tosa higiênica",
        corteTesoura: "Corte na tesoura",
        corteMaquina: "Corte na máquina",
        desembolo: "Desembolo",
        transporte: "Transporte"
    };

    if (servico && String(servico).includes(",")) {
        return String(servico)
            .split(",")
            .map(item => nomes[item.trim()] || item.trim())
            .join(", ");
    }

    return nomes[servico] || servico || "-";
}

function obterNomePorte(classificacao) {
    const nomes = {
        pequeno: "Pequeno",
        medio: "Médio",
        grande: "Grande",
        curto: "Pelo curto",
        longo: "Pelo longo"
    };

    return nomes[classificacao] || classificacao || "-";
}

function normalizarPorte(porte) {
    if (!porte) return "";

    return String(porte)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function normalizarTexto(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

// ==============================
// CADASTRO DE FUNÇÕES PERSONALIZADAS
// ==============================

function obterFuncoesSelecionadas() {
    if (!funcoesPersonalizadasAgendamento) return [];

    const selecionadas = [
        ...funcoesPersonalizadasAgendamento.querySelectorAll(
            'input[type="checkbox"]:checked'
        )
    ];

    return selecionadas.map(campo => {
        const funcao = funcoesBanho.find(
            item => String(item.id) === String(campo.dataset.funcaoId)
        );

        if (!funcao) return null;

        return {
            id: funcao.id,
            nome: funcao.nome,
            preco: Number(funcao.preco) || 0
        };
    }).filter(Boolean);
}

function renderizarFuncoesBanho() {
    if (!listaFuncoesBanho || !funcoesPersonalizadasAgendamento) return;

    // Guarda as funções que estavam selecionadas antes de atualizar a lista.
    const selecionadasAntes = obterFuncoesSelecionadas().map(
        funcao => String(funcao.id)
    );

    listaFuncoesBanho.innerHTML = "";
    funcoesPersonalizadasAgendamento.innerHTML = "";

    if (funcoesBanho.length === 0) {
        const vazio = criarElemento(
            "p",
            "funcoes-vazio",
            "Nenhuma função cadastrada ainda."
        );

        const vazioAgendamento = criarElemento(
            "span",
            "funcoes-vazio",
            "Nenhuma função personalizada disponível."
        );

        listaFuncoesBanho.appendChild(vazio);
        funcoesPersonalizadasAgendamento.appendChild(vazioAgendamento);

        return;
    }

    funcoesBanho.forEach(funcao => {
        // Item da lista de cadastro.
        const item = criarElemento("div", "funcao-item");
        const informacoes = criarElemento("div", "funcao-item-info");

        informacoes.append(
            criarElemento("strong", "", funcao.nome),
            criarElemento("span", "", formatarMoeda(funcao.preco))
        );

        const botaoExcluir = criarElemento(
            "button",
            "btn-excluir-funcao",
            "Excluir"
        );

        botaoExcluir.type = "button";
        botaoExcluir.dataset.excluirFuncaoId = String(funcao.id);

        item.append(informacoes, botaoExcluir);
        listaFuncoesBanho.appendChild(item);

        // Opção para selecionar no formulário de agendamento.
        const opcao = criarElemento("label", "funcao-opcao");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.dataset.funcaoId = String(funcao.id);
        checkbox.name = "funcoesPersonalizadas";

        checkbox.checked = selecionadasAntes.includes(String(funcao.id));

        checkbox.addEventListener("change", atualizarValorAutomatico);

        const nome = criarElemento(
            "span",
            "funcao-opcao-nome",
            funcao.nome
        );

        const preco = criarElemento(
            "span",
            "funcao-opcao-preco",
            formatarMoeda(funcao.preco)
        );

        opcao.append(checkbox, nome, preco);

        funcoesPersonalizadasAgendamento.appendChild(opcao);
    });
}

// Cadastrar nova função.
cadastroFuncoesForm?.addEventListener("submit", event => {
    event.preventDefault();

    const nome = nomeFuncaoInput.value.trim();
    const preco = Number(precoFuncaoInput.value);

    if (!nome) {
        alert("Informe o nome da função.");
        nomeFuncaoInput.focus();
        return;
    }

    if (
        precoFuncaoInput.value.trim() === "" ||
        !Number.isFinite(preco) ||
        preco < 0
    ) {
        alert("Informe um preço válido, igual ou maior que zero.");
        precoFuncaoInput.focus();
        return;
    }

    const nomeDuplicado = funcoesBanho.some(
        funcao => normalizarTexto(funcao.nome) === normalizarTexto(nome)
    );

    if (nomeDuplicado) {
        alert("Já existe uma função cadastrada com esse nome.");
        nomeFuncaoInput.focus();
        return;
    }

    const novaFuncao = {
        id: window.crypto?.randomUUID
            ? window.crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        nome,
        preco
    };

    funcoesBanho.push(novaFuncao);

    if (!salvarFuncoesBanho()) {
        funcoesBanho.pop();
        return;
    }

    renderizarFuncoesBanho();
    atualizarValorAutomatico();

    cadastroFuncoesForm.reset();

    alert("Função cadastrada com sucesso!");
});

// Excluir função cadastrada.
listaFuncoesBanho?.addEventListener("click", event => {
    const botao = event.target.closest("[data-excluir-funcao-id]");

    if (!botao) return;

    const id = botao.dataset.excluirFuncaoId;

    const funcao = funcoesBanho.find(
        item => String(item.id) === String(id)
    );

    if (!funcao) return;

    const confirmar = confirm(
        `Deseja realmente excluir a função "${funcao.nome}"?`
    );

    if (!confirmar) return;

    const anteriores = funcoesBanho;

    funcoesBanho = funcoesBanho.filter(
        item => String(item.id) !== String(id)
    );

    if (!salvarFuncoesBanho()) {
        funcoesBanho = anteriores;
        return;
    }

    renderizarFuncoesBanho();
    atualizarValorAutomatico();

    alert("Função excluída com sucesso.");
});

// ==============================
// CLIENTES E PETS
// ==============================

function atualizarClientes() {
    tutorSelect.innerHTML = "";

    const inicial = document.createElement("option");
    inicial.value = "";
    inicial.textContent = "Selecione um tutor";

    tutorSelect.appendChild(inicial);

    clientes.forEach(cliente => {
        const opcao = document.createElement("option");

        opcao.value = String(cliente.id);
        opcao.textContent = cliente.nome;

        tutorSelect.appendChild(opcao);
    });
}

function atualizarPetsDoTutor() {
    const tutorId = tutorSelect.value;

    petSelect.innerHTML = "";

    const inicial = document.createElement("option");
    inicial.value = "";
    inicial.textContent = "Selecione um pet";

    petSelect.appendChild(inicial);

    const petsDoTutor = pets.filter(
        pet => String(pet.tutorId) === String(tutorId)
    );

    petsDoTutor.forEach(pet => {
        const opcao = document.createElement("option");

        opcao.value = String(pet.id);
        opcao.textContent = pet.nome;

        petSelect.appendChild(opcao);
    });

    petSelect.disabled = petsDoTutor.length === 0;

    if (petsDoTutor.length === 0 && tutorId) {
        inicial.textContent = "Este tutor não possui pets cadastrados";
    }

    porteSelecionado = "";
    porteInfo.textContent = "Selecione um pet para identificar o porte.";

    atualizarValorAutomatico();
}

tutorSelect.addEventListener("change", atualizarPetsDoTutor);

petSelect.addEventListener("change", () => {
    const pet = pets.find(
        registro => String(registro.id) === String(petSelect.value)
    );

    const porteNormalizado = normalizarPorte(pet?.porte);

    const mapaPorte = {
        pequeno: "pequeno",
        medio: "medio",
        grande: "grande"
    };

    porteSelecionado = mapaPorte[porteNormalizado] || "";

    porteInfo.textContent = porteSelecionado
        ? `Porte do pet: ${obterNomePorte(porteSelecionado)}`
        : "O porte deste pet não está informado no cadastro.";

    atualizarValorAutomatico();
});

// ==============================
// PREÇOS E CÁLCULO DOS SERVIÇOS
// ==============================

function carregarPrecos() {
    const salvos = carregarDados(PRECOS_KEY, precosPadrao) || {};

    precos = {};

    for (const servico in precosPadrao) {
        precos[servico] = {
            ...precosPadrao[servico],
            ...(salvos[servico] || {})
        };
    }

    // Migra os preços antigos para a nova tabela sem apagar os dados anteriores.
    if (
        salvos.banho &&
        salvos.banho.pequeno !== undefined &&
        salvos.banho.pequenoCurto === undefined
    ) {
        precos.banho.pequenoCurto =
            Number(salvos.banho.pequeno) ||
            precosPadrao.banho.pequenoCurto;
    }

    if (salvos.pelo && salvos.pelo.curto !== undefined) {
        // Os valores antigos de tipo de pelo não são aplicados automaticamente
        // aos novos preços por porte, para evitar alterar os valores definidos.
    }

    for (const servico in camposPrecos) {
        for (const chave in camposPrecos[servico]) {
            const campo = document.getElementById(
                camposPrecos[servico][chave]
            );

            if (campo) {
                campo.value = Number(precos[servico][chave] ?? 0);
            }
        }
    }

    atualizarAvisoPrecos();
    atualizarValorAutomatico();
}

function atualizarAvisoPrecos() {
    if (!avisoConfigPrecos) return;

    avisoConfigPrecos.style.display = "none";
}

for (const servico in camposPrecos) {
    for (const chave in camposPrecos[servico]) {
        const campo = document.getElementById(
            camposPrecos[servico][chave]
        );

        campo?.addEventListener("input", atualizarAvisoPrecos);
    }
}

document.getElementById("salvarPrecos").addEventListener("click", function() {
    const novosPrecos = {};

    for (const servico in camposPrecos) {
        novosPrecos[servico] = {};

        for (const chave in camposPrecos[servico]) {
            const campo = document.getElementById(
                camposPrecos[servico][chave]
            );

            const valor = Number(campo.value);

            if (
                campo.value.trim() === "" ||
                !Number.isFinite(valor) ||
                valor < 0
            ) {
                alert("Preencha todos os preços com valores iguais ou maiores que zero.");
                campo.focus();
                return;
            }

            novosPrecos[servico][chave] = valor;
        }
    }

    const anteriores = precos;
    precos = novosPrecos;

    if (!salvarPrecosStorage()) {
        precos = anteriores;
        return;
    }

    atualizarValorAutomatico();

    alert("Tabela de preços atualizada com sucesso! 🧡");
});

function obterValorBrutoServicos() {
    const porte = porteSelecionado;
    const pelo = tipoPeloSelect.value;

    const possuiServicosFixos = Object.values(
        servicosSelecionados
    ).some(campo => campo.checked);

    let total = 0;

    if (possuiServicosFixos && !porte) {
        return 0;
    }

    if (servicosSelecionados.banho.checked) {
        if (!pelo) return null;

        total += Number(
            precos.banho[
                porte + (pelo === "curto" ? "Curto" : "Longo")
            ] || 0
        );
    }

    if (servicosSelecionados.shampoo.checked) {
        total += Number(precos.banho.shampoo || 0);
    }

    if (servicosSelecionados.hidratacao.checked) {
        total += Number(precos.hidratacao[porte] || 0);
    }

    if (servicosSelecionados.tosa.checked) {
        total += Number(precos.tosa[porte] || 0);
    }

    if (servicosSelecionados.corteTesoura.checked) {
        total += Number(precos.corteTesoura[porte] || 0);
    }

    if (servicosSelecionados.corteMaquina.checked) {
        total += Number(precos.corteMaquina[porte] || 0);
    }

    if (servicosSelecionados.desembolo.checked) {
        total += Number(precos.desembolo[porte] || 0);
    }

    if (servicosSelecionados.transporte.checked) {
        total += Number(precos.transporte.taxa || 0);
    }

    // Soma as funções personalizadas selecionadas.
    const funcoesSelecionadas = obterFuncoesSelecionadas();

    funcoesSelecionadas.forEach(funcao => {
        total += Number(funcao.preco) || 0;
    });

    return total;
}

function calcularDesconto(subtotal) {
    const tipo = tipoDescontoInput.value;
    const informado = Math.max(
        0,
        Number(valorDescontoInput.value) || 0
    );

    if (!tipo || !informado) return 0;

    const desconto = tipo === "porcentagem"
        ? subtotal * Math.min(informado, 100) / 100
        : informado;

    return Math.min(subtotal, desconto);
}

function atualizarValorAutomatico() {
    if (!valorInput) return;

    const subtotal = obterValorBrutoServicos();

    if (subtotal === null) {
        valorInput.value = "";
        return;
    }

    const desconto = calcularDesconto(subtotal);

    valorInput.value = Math.max(
        0,
        subtotal - desconto
    ).toFixed(2);
}

Object.values(servicosSelecionados).forEach(campo => {
    campo.addEventListener("change", atualizarValorAutomatico);
});

tipoPeloSelect.addEventListener("change", atualizarValorAutomatico);
tipoDescontoInput.addEventListener("change", atualizarValorAutomatico);
valorDescontoInput.addEventListener("input", atualizarValorAutomatico);

// ==============================
// FORMA DE PAGAMENTO
// ==============================

function atualizarFormaPagamento() {
    const credito =
        formaPagamentoInput.value === "Cartão de crédito";

    grupoParcelas.classList.toggle("visivel", credito);
    parcelasInput.disabled = !credito;

    if (!credito) {
        parcelasInput.value = "1";
    }
}

formaPagamentoInput.addEventListener("change", atualizarFormaPagamento);

funcionarioSelect?.addEventListener("change", () => {
    const funcionario = carregarFuncionariosAgenda().find(
        item => String(item.id) === String(funcionarioSelect.value)
    );

    if (funcionario) {
        profissionalInput.value = funcionario.nome;
        tipoComissaoInput.value = "porcentagem";
        valorComissaoInput.value = Number(funcionario.comissao) || 0;
        valorComissaoInput.disabled = false;
    } else {
        profissionalInput.value = "";
        tipoComissaoInput.value = "";
        valorComissaoInput.value = "";
        valorComissaoInput.disabled = true;
    }
});

tipoComissaoInput.addEventListener("change", () => {
    const possuiComissao = Boolean(tipoComissaoInput.value);

    valorComissaoInput.disabled = !possuiComissao;

    if (!possuiComissao) {
        valorComissaoInput.value = "";
    }
});

// ==============================
// CADASTRAR AGENDAMENTO
// ==============================

agendaForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const tutorId = tutorSelect.value;
    const petId = petSelect.value;

    const tutor = clientes.find(
        item => String(item.id) === String(tutorId)
    );

    const pet = pets.find(
        item => String(item.id) === String(petId)
    );

    if (!tutor || !pet) {
        alert("Selecione um tutor e um pet válidos.");
        return;
    }

    if (String(pet.tutorId) !== String(tutor.id)) {
        alert("O pet selecionado não pertence a este tutor.");
        return;
    }

    const funcoesPersonalizadasSelecionadas =
        obterFuncoesSelecionadas();

    const algumServico =
        Object.values(servicosSelecionados).some(
            campo => campo.checked
        ) ||
        funcoesPersonalizadasSelecionadas.length > 0;

    if (!algumServico || !porteSelecionado) {
        alert("O pet precisa ter o porte informado no cadastro e pelo menos um serviço selecionado.");
        return;
    }

    if (
        servicosSelecionados.banho.checked &&
        !tipoPeloSelect.value
    ) {
        alert("Selecione o tipo de pelo para calcular o banho.");
        return;
    }

    const subtotal = obterValorBrutoServicos();

    const descontoAplicado = calcularDesconto(subtotal);
    const valor = Math.max(0, subtotal - descontoAplicado);

    if (
        !Number.isFinite(valor) ||
        valor < 0 ||
        valorInput.value.trim() === ""
    ) {
        alert("Informe um valor válido para o serviço.");
        return;
    }

    const data = document.getElementById("agendaData").value;
    const horario = document.getElementById("agendaHorario").value;

    if (!data || !horario) {
        alert("Informe a data e o horário do atendimento.");
        return;
    }

    const formaPagamento = formaPagamentoInput.value;
    const bancoPagamento = bancoPagamentoInput
        ? bancoPagamentoInput.value
        : "";

    const parcelas = Number(parcelasInput.value) || 1;

    const profissional = profissionalInput.value.trim();
    const diasComPet = Number(diasComPetInput.value);
    const tipoDiaria = tipoDiariaInput.value;
    const descricaoDiaria = descricaoDiariaInput.value.trim();
    const tipoComissao = tipoComissaoInput.value;

    const valorInformadoComissao =
        Number(valorComissaoInput.value) || 0;

    if (!profissional) {
        alert("Informe o profissional responsável.");
        profissionalInput.focus();
        return;
    }

    if (!Number.isInteger(diasComPet) || diasComPet < 1) {
        alert("Informe uma quantidade válida de dias com o pet.");
        diasComPetInput.focus();
        return;
    }

    if (!tipoDiaria) {
        alert("Selecione se a diária é comum ou especial.");
        tipoDiariaInput.focus();
        return;
    }

    if (tipoComissao && valorInformadoComissao < 0) {
        alert("Informe um valor válido para a comissão.");
        valorComissaoInput.focus();
        return;
    }

    const comissaoCalculada = tipoComissao === "porcentagem"
        ? valor * Math.min(valorInformadoComissao, 100) / 100
        : tipoComissao === "fixo"
            ? valorInformadoComissao
            : 0;

    if (
        formaPagamento === "Cartão de crédito" &&
        (parcelas < 1 || parcelas > 12)
    ) {
        alert("Selecione uma quantidade válida de parcelas.");
        parcelasInput.focus();
        return;
    }

    const novoAgendamento = {
        id: Date.now().toString(),

        tutorId: tutor.id,
        tutorNome: tutor.nome,

        petId: pet.id,
        petNome: pet.nome,

        servico: Object.keys(servicosSelecionados)
            .filter(chave => servicosSelecionados[chave].checked)
            .join(", "),

        servicos: Object.keys(servicosSelecionados)
            .filter(chave => servicosSelecionados[chave].checked),

        // Salva uma cópia dos dados das funções no próprio agendamento.
        // Assim, excluir uma função do cadastro não altera atendimentos antigos.
        funcoesPersonalizadas: funcoesPersonalizadasSelecionadas.map(funcao => ({
            id: funcao.id,
            nome: funcao.nome,
            preco: Number(funcao.preco)
        })),

        porte: porteSelecionado,
        tipoPelo: tipoPeloSelect.value,

        profissional,
        funcionarioId: funcionarioSelect?.value || "",
        funcionarioNome:
            funcionarioSelect?.selectedOptions?.[0]?.textContent || "",

        diasComPet,
        tipoDiaria,
        descricaoDiaria,
        tipoComissao,
        valorComissao: valorInformadoComissao,
        comissaoCalculada,

        data,
        horario,
        subtotal,
        tipoDesconto: tipoDescontoInput.value,
        valorDesconto: Number(valorDescontoInput.value) || 0,
        descontoAplicado,
        valor,

        formaPagamento: formaPagamento || "",
        bancoPagamento: bancoPagamento || "",

        dataPagamento: formaPagamento && valor > 0
            ? obterDataLocalHoje()
            : "",

        parcelasPagamento:
            formaPagamento === "Cartão de crédito" ? parcelas : 1,

        status: document.getElementById("agendaStatus").value,

        observacoes: document
            .getElementById("agendaObservacoes")
            .value.trim(),

        criadoEm: new Date().toISOString()
    };

    agendamentos.push(novoAgendamento);

    if (!salvarAgendamentos()) {
        agendamentos.pop();
        return;
    }

    if (!registrarComissaoFuncionario(
        novoAgendamento,
        "Banho",
        "agenda-banho"
    )) {
        // O agendamento permanece salvo; o aviso informa que o registro financeiro falhou.
    }

    atualizarAgenda();
    agendaForm.reset();

    atualizarValorAutomatico();

    petSelect.innerHTML =
        '<option value="">Selecione um pet</option>';

    petSelect.disabled = true;

    atualizarFormaPagamento();

    alert("Agendamento cadastrado com sucesso! 🛁");
});

agendaForm.addEventListener("reset", function() {
    setTimeout(() => {
        atualizarValorAutomatico();
        atualizarFormaPagamento();

        porteSelecionado = "";

        porteInfo.textContent =
            "Selecione um pet para identificar o porte.";

        tipoComissaoInput.value = "";
        valorComissaoInput.value = "";
        valorComissaoInput.disabled = true;

        petSelect.innerHTML =
            '<option value="">Selecione um pet</option>';

        petSelect.disabled = true;
    }, 0);
});

// ==============================
// ELEMENTOS DOS CARTÕES
// ==============================

function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);

    if (classe) elemento.className = classe;
    if (texto !== undefined) elemento.textContent = texto;

    return elemento;
}

function adicionarInformacao(container, titulo, valor) {
    const item = criarElemento("div", "banho-info-item");

    item.append(
        criarElemento("span", "banho-info-label", titulo),
        criarElemento("strong", "banho-info-value", valor || "-")
    );

    container.appendChild(item);
}

function obterClassificacao(item) {
    const classificacao = item.porte;

    return obterNomePorte(classificacao) +
        (item.tipoPelo ? ` — pelo ${item.tipoPelo}` : "");
}

function criarCartao(item) {
    const card = criarElemento("article", "banho-card");

    const pet = pets.find(
        registro => String(registro.id) === String(item.petId)
    );

    const cabecalho = criarElemento("div", "banho-card-header");
    const principal = criarElemento("div", "banho-card-principal");

    const foto = criarElemento("img", "banho-card-foto");
    foto.alt = item.petNome || "Pet";

    if (pet && pet.foto) {
        foto.src = pet.foto;

        foto.classList.add("pet-foto-ampliavel");
        foto.tabIndex = 0;

        foto.setAttribute("role", "button");

        foto.setAttribute(
            "aria-label",
            `Ampliar foto de ${item.petNome || "pet"}`
        );

        foto.title = "Clique para ampliar a foto";
    } else {
        foto.src = "img/logo-petsitter-transparente.png";
    }

    foto.onerror = () => {
        foto.onerror = null;
        foto.src = "img/logo-petsitter-transparente.png";

        foto.classList.remove("pet-foto-ampliavel");
        foto.removeAttribute("role");
        foto.removeAttribute("tabindex");
    };

    const identificacao = criarElemento(
        "div",
        "banho-card-identificacao"
    );

    identificacao.append(
        criarElemento(
            "h3",
            "banho-card-nome",
            item.petNome || "Pet sem nome"
        ),
        criarElemento(
            "p",
            "banho-card-tutor",
            `Tutor: ${item.tutorNome || "-"}`
        )
    );

    principal.append(foto, identificacao);

    const statusClasse = {
        "Agendado": "banho-status-agendado",
        "Concluído": "banho-status-concluido",
        "Cancelado": "banho-status-cancelado"
    };

    const status = criarElemento(
        "span",
        `banho-status ${statusClasse[item.status] || "banho-status-agendado"}`,
        item.status || "Agendado"
    );

    cabecalho.append(principal, status);

    const resumo = criarElemento("div", "banho-card-resumo");

    adicionarInformacao(resumo, "Data", formatarData(item.data));
    adicionarInformacao(resumo, "Horário", item.horario);

    const nomesServicos = Array.isArray(item.servicos)
        ? item.servicos.map(obterNomeServico)
        : item.servico
            ? [obterNomeServico(item.servico)]
            : [];

    const nomesFuncoes = Array.isArray(item.funcoesPersonalizadas)
        ? item.funcoesPersonalizadas.map(funcao => funcao.nome)
        : [];

    adicionarInformacao(
        resumo,
        "Serviços",
        [...nomesServicos, ...nomesFuncoes].join(", ") || "-"
    );

    adicionarInformacao(
        resumo,
        "Valor",
        formatarMoeda(item.valor)
    );

    const detalhes = criarElemento("div", "banho-card-detalhes");
    detalhes.hidden = true;

    const grade = criarElemento("div", "banho-info-grid");

    adicionarInformacao(
        grade,
        "Classificação",
        obterClassificacao(item)
    );

    // Exibe o nome e o preço das funções salvos no atendimento.
    if (
        Array.isArray(item.funcoesPersonalizadas) &&
        item.funcoesPersonalizadas.length > 0
    ) {
        adicionarInformacao(
            grade,
            "Funções personalizadas",
            item.funcoesPersonalizadas
                .map(funcao =>
                    `${funcao.nome} (${formatarMoeda(funcao.preco)})`
                )
                .join(", ")
        );
    }

    adicionarInformacao(
        grade,
        "Profissional",
        item.profissional || "Não informado"
    );

    adicionarInformacao(
        grade,
        "Dias com o pet",
        item.diasComPet
            ? `${item.diasComPet} ${Number(item.diasComPet) === 1 ? "dia" : "dias"}`
            : "Não informado"
    );

    adicionarInformacao(
        grade,
        "Tipo de diária",
        item.tipoDiaria || "Não informado"
    );

    adicionarInformacao(
        grade,
        "Descrição da diária",
        item.descricaoDiaria || "Não informada"
    );

    adicionarInformacao(
        grade,
        "Comissão",
        item.tipoComissao === "porcentagem"
            ? `${Number(item.valorComissao) || 0}% (${formatarMoeda(item.comissaoCalculada)})`
            : item.tipoComissao === "fixo"
                ? formatarMoeda(item.comissaoCalculada)
                : "Sem comissão"
    );

    adicionarInformacao(
        grade,
        "Subtotal",
        formatarMoeda(item.subtotal ?? item.valor)
    );

    if (Number(item.descontoAplicado) > 0) {
        adicionarInformacao(
            grade,
            "Desconto",
            formatarMoeda(item.descontoAplicado)
        );
    }

    adicionarInformacao(
        grade,
        "Forma de pagamento",
        item.formaPagamento || "Ainda não foi pago"
    );

    adicionarInformacao(
        grade,
        "Banco do pagamento",
        item.bancoPagamento || "Não informado"
    );

    adicionarInformacao(
        grade,
        "Parcelas",
        item.formaPagamento === "Cartão de crédito"
            ? `${Number(item.parcelasPagamento) || 1}x`
            : "-"
    );

    adicionarInformacao(
        grade,
        "Status",
        item.status || "Agendado"
    );

    detalhes.appendChild(grade);

    const observacoes = criarElemento("div", "banho-observacoes");

    observacoes.append(
        criarElemento("strong", "", "Observações"),
        criarElemento(
            "p",
            "",
            item.observacoes || "Nenhuma observação registrada."
        )
    );

    detalhes.appendChild(observacoes);

    const acoes = criarElemento("div", "banho-card-acoes");

    const botaoDetalhes = criarElemento(
        "button",
        "btn-detalhes-banho",
        "Ler mais"
    );

    botaoDetalhes.type = "button";

    botaoDetalhes.addEventListener("click", () => {
        detalhes.hidden = !detalhes.hidden;

        botaoDetalhes.textContent = detalhes.hidden
            ? "Ler mais"
            : "Mostrar menos";
    });

    const botaoStatus = criarElemento(
        "button",
        "btn-status",
        "Alterar status"
    );

    botaoStatus.type = "button";
    botaoStatus.dataset.id = item.id;

    const botaoExcluir = criarElemento(
        "button",
        "btn-excluir-agenda",
        "Excluir"
    );

    botaoExcluir.type = "button";
    botaoExcluir.dataset.id = item.id;

    acoes.append(botaoDetalhes, botaoStatus, botaoExcluir);

    card.append(cabecalho, resumo, detalhes, acoes);

    return card;
}

// ==============================
// LISTAGEM E FILTROS
// ==============================

function atualizarAgenda() {
    agendaCards.innerHTML = "";

    agendamentos = carregarDados(AGENDA_KEY);

    if (!Array.isArray(agendamentos)) {
        agendamentos = [];
    }

    const dataSelecionada = filtroData.value;
    const statusSelecionado = filtroStatus.value;
    const busca = normalizarTexto(filtroBusca?.value || "");

    const filtrados = agendamentos
        .filter(item => !dataSelecionada || item.data === dataSelecionada)
        .filter(item => !statusSelecionado || item.status === statusSelecionado)
        .filter(item => {
            if (!busca) return true;

            return (
                normalizarTexto(item.petNome).includes(busca) ||
                normalizarTexto(item.tutorNome).includes(busca)
            );
        })
        .sort((a, b) => {
            const dataA = `${a.data} ${a.horario}`;
            const dataB = `${b.data} ${b.horario}`;

            return dataA.localeCompare(dataB);
        });

    if (filtrados.length === 0) {
        const mensagem = busca || dataSelecionada || statusSelecionado
            ? "Nenhum agendamento encontrado para essa pesquisa."
            : "Nenhum agendamento cadastrado.";

        agendaCards.appendChild(
            criarElemento("p", "empty-table", mensagem)
        );
    } else {
        filtrados.forEach(item => {
            agendaCards.appendChild(criarCartao(item));
        });
    }

    atualizarResumo();
}

// ==============================
// RESUMO
// ==============================

function atualizarResumo() {
    const pendentes = agendamentos.filter(
        item => item.status === "Agendado"
    );

    const concluidos = agendamentos.filter(
        item => item.status === "Concluído"
    );

    document.getElementById("totalAgendamentos").textContent =
        agendamentos.length;

    document.getElementById("servicosPendentes").textContent =
        pendentes.length;

    document.getElementById("servicosConcluidos").textContent =
        concluidos.length;
}

// ==============================
// AMPLIAÇÃO DAS FOTOS NOS CARTÕES
// ==============================

agendaCards.addEventListener("click", function(event) {
    const foto = event.target.closest(".pet-foto-ampliavel");

    if (!foto) return;

    abrirFotoBanho(foto.src, foto.alt);
});

agendaCards.addEventListener("keydown", function(event) {
    const foto = event.target.closest(".pet-foto-ampliavel");

    if (
        foto &&
        (event.key === "Enter" || event.key === " ")
    ) {
        event.preventDefault();
        abrirFotoBanho(foto.src, foto.alt);
    }
});

// ==============================
// ALTERAR STATUS E EXCLUIR
// ==============================

agendaCards.addEventListener("click", function(event) {
    const botaoStatus = event.target.closest(".btn-status");
    const botaoExcluir = event.target.closest(".btn-excluir-agenda");

    if (botaoStatus) {
        const item = agendamentos.find(
            agendamento =>
                String(agendamento.id) === String(botaoStatus.dataset.id)
        );

        if (!item) return;

        const opcoes = ["Agendado", "Concluído", "Cancelado"];
        const atual = opcoes.indexOf(item.status);
        const proximo = opcoes[(atual + 1) % opcoes.length];

        const confirmar = confirm(
            `Deseja alterar o status de "${item.status}" para "${proximo}"?`
        );

        if (!confirmar) return;

        const anterior = item.status;
        item.status = proximo;

        if (!salvarAgendamentos()) {
            item.status = anterior;
            return;
        }

        atualizarAgenda();
        return;
    }

    if (botaoExcluir) {
        const confirmar = confirm(
            "Deseja realmente excluir este agendamento?"
        );

        if (!confirmar) return;

        const anteriores = agendamentos;

        agendamentos = agendamentos.filter(
            item => String(item.id) !== String(botaoExcluir.dataset.id)
        );

        if (!salvarAgendamentos()) {
            agendamentos = anteriores;
            return;
        }

        const excluido = anteriores.find(item =>
            String(item.id) === String(botaoExcluir.dataset.id)
        );

        if (excluido) {
            excluirRegistroFuncionarioVinculado(
                excluido,
                "agenda-banho"
            );
        }

        atualizarAgenda();

        alert("Agendamento excluído com sucesso.");
    }
});

// ==============================
// FILTROS
// ==============================

filtroData.addEventListener("change", atualizarAgenda);
filtroStatus.addEventListener("change", atualizarAgenda);

if (filtroBusca) {
    filtroBusca.addEventListener("input", atualizarAgenda);
}

// ==============================
// ATUALIZAÇÃO DE DADOS
// ==============================

window.addEventListener("storage", event => {
    if (event.key === AGENDA_KEY) {
        atualizarAgenda();
    }

    if (event.key === CHAVE_FUNCIONARIOS) {
        atualizarSelectFuncionarios();
    }

    if (event.key === FUNCOES_BANHO_KEY) {
        funcoesBanho = carregarDados(FUNCOES_BANHO_KEY, []);

        if (!Array.isArray(funcoesBanho)) {
            funcoesBanho = [];
        }

        renderizarFuncoesBanho();
        atualizarValorAutomatico();
    }
});

// ==============================
// INICIALIZAÇÃO
// ==============================

async function carregarTutoresEPetsDoSupabase() {
    try {
        const [resultadoClientes, resultadoPets] = await Promise.all([
            supabase
                .from("clientes")
                .select("*")
                .order("id", { ascending: false }),

            supabase
                .from("pets")
                .select("*")
                .order("id", { ascending: false })
        ]);

        if (resultadoClientes.error) throw resultadoClientes.error;
        if (resultadoPets.error) throw resultadoPets.error;

        clientes = (resultadoClientes.data || []).map(cliente => ({
            id: cliente.id,
            nome: cliente.nome
        }));

        pets = (resultadoPets.data || []).map(pet => ({
            id: pet.id,
            nome: pet.nome,
            tutorId: pet.cliente_id,
            porte: pet.porte,
            foto: pet.foto_url
        }));

        atualizarClientes();
        atualizarAgenda();

    } catch (erro) {
        console.error(
            "Erro ao carregar tutores e pets do Supabase:",
            erro
        );

        alert(
            "Não foi possível carregar os tutores e pets. Verifique a conexão com o Supabase."
        );
    }
}

carregarPrecos();
renderizarFuncoesBanho();
atualizarSelectFuncionarios();
atualizarFormaPagamento();
atualizarAgenda();
carregarTutoresEPetsDoSupabase();

console.log("Agenda de Banho iniciada com sucesso!");
