
const CLIENT_KEY = "hotelPetClientes";
const PET_KEY = "hotelPetAnimais";
const CHAVE_VET_AGENDA = "petsitterAgendaVet";
const CHAVE_FUNCIONARIOS = "petsitterFuncionarios";
const CHAVE_REGISTROS_FUNCIONARIOS = "petsitterRegistrosFuncionarios";
const funcionarioSelect = document.getElementById("vetFuncionario");

const vetForm = document.getElementById("vetForm");
const vetCards = document.getElementById("vetCards");

const tutorSelect = document.getElementById("vetTutor");
const petSelect = document.getElementById("vetPet");

const categoriaSelect = document.getElementById("vetCategoria");
const procedimentoSelect = document.getElementById("vetProcedimento");
const outroInput = document.getElementById("vetOutro");
const grupoOutro = document.getElementById("grupoOutro");

const formaPagamentoInput = document.getElementById("vetFormaPagamento");
const bancoPagamentoInput = document.getElementById("vetBancoPagamento");
const grupoParcelas = document.getElementById("grupoParcelas");
const parcelasInput = document.getElementById("vetParcelas");

const tipoDescontoInput = document.getElementById("vetTipoDesconto");
const valorDescontoInput = document.getElementById("vetValorDesconto");

const tipoComissaoInput = document.getElementById("vetTipoComissao");
const valorComissaoInput = document.getElementById("vetValorComissao");

const filtroData = document.getElementById("filtroData");
const filtroBusca = document.getElementById("filtroBusca");
const filtroStatus = document.getElementById("filtroStatus");

// ==============================
// AMPLIAR FOTOS DOS PETS
// ==============================

let modalFotoVet = null;

function criarModalFotoVet() {
    if (modalFotoVet) return;

    modalFotoVet = document.createElement("div");
    modalFotoVet.className = "foto-pet-modal";
    modalFotoVet.setAttribute("aria-hidden", "true");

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
    modalFotoVet.appendChild(conteudo);
    document.body.appendChild(modalFotoVet);

    botaoFechar.addEventListener("click", fecharFotoVet);

    modalFotoVet.addEventListener("click", function(event) {
        if (event.target === modalFotoVet) {
            fecharFotoVet();
        }
    });
}

function abrirFotoVet(src, nome) {
    if (!src || src.includes("logo-petsitter-transparente.png")) return;

    criarModalFotoVet();

    const imagem = modalFotoVet.querySelector(
        ".foto-pet-modal-imagem"
    );

    imagem.src = src;
    imagem.alt = `Foto ampliada de ${nome || "pet"}`;

    modalFotoVet.classList.add("ativo");
    modalFotoVet.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

function fecharFotoVet() {
    if (!modalFotoVet) return;

    modalFotoVet.classList.remove("ativo");
    modalFotoVet.setAttribute("aria-hidden", "true");

    modalFotoVet.querySelector(
        ".foto-pet-modal-imagem"
    ).src = "";

    document.body.style.overflow = "";
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        fecharFotoVet();
    }
});

// ==============================
// TIPOS DE EXAMES E PROCEDIMENTOS
// ==============================

const procedimentos = {
    Consulta: [
        "Consulta veterinária",
        "Consulta de rotina",
        "Consulta preventiva",
        "Consulta especializada",
        "Consulta dermatológica",
        "Consulta cardiológica",
        "Consulta oftalmológica",
        "Consulta odontológica",
        "Consulta ortopédica",
        "Consulta neurológica",
        "Consulta nutricional",
        "Consulta comportamental",
        "Retorno veterinário",
        "Avaliação clínica",
        "Avaliação pré-operatória",
        "Avaliação pós-operatória",
        "Atendimento de emergência",
        "Segunda opinião"
    ],

    Laboratorial: [
        "Hemograma completo",
        "Hemograma com pesquisa de hemoparasitas",
        "Hemoglobina",
        "Hematócrito",
        "Contagem de plaquetas",
        "Leucograma",
        "Glicemia",
        "Frutosamina",
        "Ureia",
        "Creatinina",
        "ALT / TGP",
        "AST / TGO",
        "Fosfatase alcalina",
        "GGT",
        "Bilirrubinas",
        "Albumina",
        "Proteínas totais e frações",
        "Colesterol",
        "Triglicerídeos",
        "Cálcio",
        "Fósforo",
        "Sódio",
        "Potássio",
        "Eletrólitos",
        "Dosagem hormonal",
        "T4 total",
        "T4 livre",
        "TSH",
        "Coagulograma",
        "Tempo de protrombina",
        "Tempo de tromboplastina",
        "Sorologia",
        "Cultura bacteriana",
        "Antibiograma",
        "Citologia",
        "Histopatológico",
        "Biópsia"
    ],

    Fezes: [
        "Exame parasitológico de fezes",
        "Coproparasitológico",
        "Pesquisa de giárdia",
        "Teste de antígeno para giárdia",
        "Pesquisa de sangue oculto nas fezes",
        "Coprocultura",
        "Pesquisa de protozoários",
        "Pesquisa de ovos e parasitas",
        "Exame de fezes seriado"
    ],

    Urina: [
        "Urinálise",
        "Exame de urina tipo 1",
        "EAS",
        "Urocultura",
        "Antibiograma de urina",
        "Relação proteína/creatinina urinária",
        "Sedimentoscopia urinária",
        "Densidade urinária",
        "Dosagem de proteína urinária"
    ],

    Pele: [
        "Raspado de pele",
        "Raspado cutâneo profundo",
        "Raspado cutâneo superficial",
        "Citologia dermatológica",
        "Pesquisa de fungos",
        "Cultura fúngica",
        "Pesquisa de ácaros",
        "Tricograma",
        "Biópsia de pele",
        "Histopatológico de pele",
        "Teste alérgico",
        "Cultura bacteriana de pele"
    ],

    Imagem: [
        "Ultrassonografia abdominal",
        "Ultrassonografia gestacional",
        "Ultrassonografia de órgãos",
        "Raio-X",
        "Raio-X de tórax",
        "Raio-X abdominal",
        "Raio-X ortopédico",
        "Tomografia computadorizada",
        "Ressonância magnética",
        "Endoscopia",
        "Colonoscopia"
    ],

    Cardiológico: [
        "Eletrocardiograma",
        "Ecocardiograma",
        "Holter",
        "Aferição de pressão arterial",
        "Avaliação cardiológica"
    ],

    Infeccioso: [
        "Teste de FIV",
        "Teste de FeLV",
        "Teste FIV/FeLV",
        "Teste para cinomose",
        "Teste para parvovirose",
        "Teste para leishmaniose",
        "Teste para erliquiose",
        "Teste para babesiose",
        "Teste para dirofilariose",
        "Teste rápido para doenças infecciosas",
        "Sorologia para doenças infecciosas",
        "PCR para agentes infecciosos"
    ],

    Procedimento: [
        "Coleta de sangue",
        "Coleta de urina",
        "Coleta de fezes",
        "Coleta de material para biópsia",
        "Curativo",
        "Limpeza de feridas",
        "Retirada de pontos",
        "Aplicação de medicamento",
        "Fluidoterapia",
        "Nebulização",
        "Limpeza dentária",
        "Extração dentária",
        "Procedimento odontológico",
        "Pequeno procedimento cirúrgico",
        "Cirurgia",
        "Internação",
        "Observação clínica",
        "Microchipagem"
    ],

    Vacina: [
        "Vacina antirrábica",
        "Vacina V8",
        "Vacina V10",
        "Vacina V4",
        "Vacina V5",
        "Vacina contra gripe canina",
        "Vacina contra giárdia",
        "Vacina contra leishmaniose",
        "Reforço vacinal",
        "Vermifugação",
        "Controle de ectoparasitas",
        "Aplicação de antipulgas",
        "Aplicação de carrapaticida"
    ],

    Outro: [
        "Outro exame ou procedimento"
    ]
};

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

let clientes = carregarDados(CLIENT_KEY);
let pets = carregarDados(PET_KEY);
let atendimentos = carregarDados(CHAVE_VET_AGENDA);

if (!Array.isArray(clientes)) clientes = [];
if (!Array.isArray(pets)) pets = [];
if (!Array.isArray(atendimentos)) atendimentos = [];

function salvarAtendimentos() {
    try {
        localStorage.setItem(CHAVE_VET_AGENDA, JSON.stringify(atendimentos));
        return true;
    } catch (erro) {
        console.error(erro);
        alert("Não foi possível salvar os atendimentos veterinários.");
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

    funcionarioSelect.innerHTML = '<option value="">Selecione um funcionário (opcional)</option>';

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

function registrarComissaoFuncionario(item) {
    const funcionarioId = item.funcionarioId;
    if (funcionarioId === undefined || funcionarioId === null || funcionarioId === "") {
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
        const salvos = JSON.parse(localStorage.getItem(CHAVE_REGISTROS_FUNCIONARIOS));
        registros = Array.isArray(salvos) ? salvos : [];
    } catch {
        registros = [];
    }

    const valorServico = Math.max(0, Number(item.valor) || 0);
    const porcentagem = Math.min(100, Math.max(0, Number(funcionario.comissao) || 0));
    const valorComissao = valorServico * (porcentagem / 100);
    const idRegistro = `agenda-vet-${item.id}`;

    const novoRegistro = {
        id: idRegistro,
        funcionarioId: funcionario.id,
        funcionarioNome: funcionario.nome,
        data: item.data,
        setor: "Veterinária",
        valorServico,
        comissaoPorcentagem: porcentagem,
        valorComissao,
        origemTipo: "agenda-vet",
        origemId: String(item.id)
    };

    registros = registros.filter(registro => String(registro.id) !== idRegistro);
    registros.push(novoRegistro);

    try {
        localStorage.setItem(CHAVE_REGISTROS_FUNCIONARIOS, JSON.stringify(registros));
        return true;
    } catch (erro) {
        console.error("Erro ao registrar comissão do funcionário:", erro);
        alert("O atendimento foi salvo, mas não foi possível registrar a comissão em Financeiro > Funcionários.");
        return false;
    }
}

function excluirRegistroFuncionarioVinculado(item) {
    let registros = [];
    try {
        const salvos = JSON.parse(localStorage.getItem(CHAVE_REGISTROS_FUNCIONARIOS));
        registros = Array.isArray(salvos) ? salvos : [];
    } catch {
        return;
    }

    registros = registros.filter(registro =>
        !(registro.origemTipo === "agenda-vet" &&
          String(registro.origemId) === String(item.id))
    );

    localStorage.setItem(CHAVE_REGISTROS_FUNCIONARIOS, JSON.stringify(registros));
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

function normalizarTexto(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);

    if (classe) elemento.className = classe;
    if (texto !== undefined) elemento.textContent = texto;

    return elemento;
}

function adicionarInformacao(container, titulo, valor) {
    const item = criarElemento("div", "vet-info-item");

    const label = criarElemento("span", "vet-info-label", titulo);
    const conteudo = criarElemento("strong", "vet-info-value", valor || "-");

    item.append(label, conteudo);
    container.appendChild(item);
}

function adicionarDetalheTexto(container, titulo, texto, classe = "") {
    if (!texto) return;

    const bloco = criarElemento(
        "div",
        `vet-card-texto ${classe}`.trim()
    );

    bloco.appendChild(
        criarElemento("strong", "vet-card-texto-titulo", titulo)
    );

    bloco.appendChild(
        criarElemento("p", "vet-card-texto-conteudo", texto)
    );

    container.appendChild(bloco);
}

// ==============================
// DESCONTOS
// ==============================

function calcularDesconto(subtotal, tipo, informado) {
    subtotal = Math.max(0, Number(subtotal) || 0);
    informado = Math.max(0, Number(informado) || 0);

    if (tipo === "fixo") {
        return Math.min(subtotal, informado);
    }

    if (tipo === "porcentagem") {
        return subtotal * Math.min(100, informado) / 100;
    }

    return 0;
}

function obterSubtotalAtendimento(item) {
    if (item.subtotal !== undefined && item.subtotal !== null) {
        return Math.max(0, Number(item.subtotal) || 0);
    }

    return Math.max(0, Number(item.valor) || 0);
}

function obterDescontoAtendimento(item) {
    return Math.max(0, Number(item.descontoAplicado) || 0);
}

function obterTotalAtendimento(item) {
    return Math.max(0, Number(item.valor) || 0);
}

// ==============================
// CLIENTES E PETS
// ==============================

function atualizarClientes() {
    clientes = carregarDados(CLIENT_KEY);

    if (!Array.isArray(clientes)) clientes = [];

    const valorAnterior = tutorSelect.value;

    tutorSelect.innerHTML = "";

    const inicial = document.createElement("option");
    inicial.value = "";
    inicial.textContent = "Selecione um tutor";

    tutorSelect.appendChild(inicial);

    clientes.forEach(cliente => {
        const opcao = document.createElement("option");
        opcao.value = cliente.id;
        opcao.textContent = cliente.nome;
        tutorSelect.appendChild(opcao);
    });

    if (clientes.some(c => String(c.id) === String(valorAnterior))) {
        tutorSelect.value = valorAnterior;
    }

    atualizarPetsDoTutor();
}

function atualizarPetsDoTutor() {
    pets = carregarDados(PET_KEY);

    if (!Array.isArray(pets)) pets = [];

    const tutorId = tutorSelect.value;
    const valorAnterior = petSelect.value;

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
        opcao.value = pet.id;
        opcao.textContent = pet.nome;
        petSelect.appendChild(opcao);
    });

    petSelect.disabled = petsDoTutor.length === 0;

    if (petsDoTutor.some(p => String(p.id) === String(valorAnterior))) {
        petSelect.value = valorAnterior;
    }

    if (petsDoTutor.length === 0 && tutorId) {
        inicial.textContent = "Este tutor não possui pets cadastrados";
    }
}

tutorSelect.addEventListener("change", atualizarPetsDoTutor);

// ==============================
// CATEGORIAS E PROCEDIMENTOS
// ==============================

function atualizarProcedimentos() {
    const categoria = categoriaSelect.value;

    procedimentoSelect.innerHTML = "";

    const inicial = document.createElement("option");
    inicial.value = "";
    inicial.textContent = "Selecione o exame ou procedimento";

    procedimentoSelect.appendChild(inicial);

    const lista = procedimentos[categoria] || [];

    lista.forEach(nome => {
        const opcao = document.createElement("option");
        opcao.value = nome;
        opcao.textContent = nome;
        procedimentoSelect.appendChild(opcao);
    });

    procedimentoSelect.disabled = lista.length === 0;

    const outroSelecionado = categoria === "Outro";

    grupoOutro.classList.toggle("visivel", outroSelecionado);
    outroInput.required = outroSelecionado;

    if (!outroSelecionado) {
        outroInput.value = "";
    }
}

categoriaSelect.addEventListener("change", atualizarProcedimentos);

// ==============================
// PAGAMENTO
// ==============================

function atualizarFormaPagamento() {
    const credito = formaPagamentoInput.value === "Cartão de crédito";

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
        tipoComissaoInput.value = "porcentagem";
        valorComissaoInput.value = Number(funcionario.comissao) || 0;
        valorComissaoInput.disabled = false;
    } else {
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
// CADASTRAR ATENDIMENTO
// ==============================

vetForm.addEventListener("submit", function(event) {
    event.preventDefault();

    clientes = carregarDados(CLIENT_KEY);
    pets = carregarDados(PET_KEY);

    if (!Array.isArray(clientes)) clientes = [];
    if (!Array.isArray(pets)) pets = [];

    const tutor = clientes.find(
        item => String(item.id) === String(tutorSelect.value)
    );

    const pet = pets.find(
        item => String(item.id) === String(petSelect.value)
    );

    if (!tutor || !pet) {
        alert("Selecione um tutor e um pet válidos.");
        return;
    }

    if (String(pet.tutorId) !== String(tutor.id)) {
        alert("O pet selecionado não pertence a este tutor.");
        return;
    }

    const categoria = categoriaSelect.value;
    const procedimentoSelecionado = procedimentoSelect.value;

    if (!categoria || !procedimentoSelecionado) {
        alert("Selecione a categoria e o exame ou procedimento.");
        return;
    }

    let procedimento = procedimentoSelecionado;

    if (categoria === "Outro") {
        procedimento = outroInput.value.trim();

        if (!procedimento) {
            alert("Descreva o exame ou procedimento.");
            outroInput.focus();
            return;
        }
    }

    const data = document.getElementById("vetData").value;
    const horario = document.getElementById("vetHorario").value;

    if (!data || !horario) {
        alert("Informe a data e o horário do atendimento.");
        return;
    }

    const valorTexto = document.getElementById("vetValor").value;
    const valor = valorTexto.trim() === "" ? 0 : Number(valorTexto);

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Informe um valor válido.");
        return;
    }

    const tipoDesconto = tipoDescontoInput?.value || "";
    const descontoTexto = valorDescontoInput?.value.trim() || "";
    const descontoInformado = descontoTexto === ""
        ? 0
        : Number(descontoTexto);

    if (!Number.isFinite(descontoInformado) || descontoInformado < 0) {
        alert("Informe um desconto válido.");
        valorDescontoInput?.focus();
        return;
    }

    if (descontoInformado > 0 && !tipoDesconto) {
        alert("Selecione o tipo de desconto.");
        tipoDescontoInput?.focus();
        return;
    }

    if (tipoDesconto === "porcentagem" && descontoInformado > 100) {
        alert("O desconto percentual não pode ultrapassar 100%.");
        valorDescontoInput.focus();
        return;
    }

    const descontoAplicado = calcularDesconto(
        valor,
        tipoDesconto,
        descontoInformado
    );

    const valorFinal = Math.max(0, valor - descontoAplicado);

    const tipoComissao = tipoComissaoInput.value;
    const valorInformadoComissao = valorComissaoInput.value.trim() === ""
        ? 0
        : Number(valorComissaoInput.value);

    if (
        tipoComissao &&
        (!Number.isFinite(valorInformadoComissao) || valorInformadoComissao < 0)
    ) {
        alert("Informe um valor válido para a comissão.");
        valorComissaoInput.focus();
        return;
    }

    if (tipoComissao === "porcentagem" && valorInformadoComissao > 100) {
        alert("A comissão percentual não pode ultrapassar 100%.");
        valorComissaoInput.focus();
        return;
    }

    const comissaoCalculada = tipoComissao === "porcentagem"
        ? valorFinal * valorInformadoComissao / 100
        : tipoComissao === "fixo"
            ? valorInformadoComissao
            : 0;

    const formaPagamento = formaPagamentoInput.value;

    const bancoPagamento = bancoPagamentoInput
        ? bancoPagamentoInput.value
        : "";

    const parcelas = Number(parcelasInput.value) || 1;

    if (
        formaPagamento === "Cartão de crédito" &&
        (parcelas < 1 || parcelas > 12)
    ) {
        alert("Selecione uma quantidade válida de parcelas.");
        parcelasInput.focus();
        return;
    }

    const novoAtendimento = {
        id: Date.now().toString(),

        tutorId: tutor.id,
        tutorNome: tutor.nome,

        petId: pet.id,
        petNome: pet.nome,

        categoria,
        procedimento,

        veterinario: document.getElementById("vetVeterinario").value.trim(),
        clinica: document.getElementById("vetClinica").value.trim(),

        data,
        horario,

        subtotal: valor,
        descontoTipo: tipoDesconto,
        descontoInformado,
        descontoAplicado,

        valor: valorFinal,

        funcionarioId: funcionarioSelect?.value || "",
        funcionarioNome: funcionarioSelect?.selectedOptions?.[0]?.textContent || "",
        tipoComissao,
        valorComissao: valorInformadoComissao,
        comissaoCalculada,

        formaPagamento: formaPagamento || "",
        bancoPagamento: bancoPagamento || "",

        parcelasPagamento:
            formaPagamento === "Cartão de crédito" ? parcelas : 1,

        dataPagamento: formaPagamento && valorFinal > 0
            ? obterDataLocalHoje()
            : "",

        status: document.getElementById("vetStatus").value,

        resultado: document.getElementById("vetResultado").value.trim(),
        observacoes: document.getElementById("vetObservacoes").value.trim(),

        criadoEm: new Date().toISOString()
    };

    atendimentos.push(novoAtendimento);

    if (!salvarAtendimentos()) {
        atendimentos.pop();
        return;
    }

    registrarComissaoFuncionario(novoAtendimento);

    atualizarAgenda();

    vetForm.reset();

    petSelect.innerHTML = '<option value="">Selecione um pet</option>';
    petSelect.disabled = true;

    procedimentoSelect.innerHTML =
        '<option value="">Selecione primeiro a categoria</option>';

    procedimentoSelect.disabled = true;

    grupoOutro.classList.remove("visivel");
    outroInput.required = false;

    atualizarFormaPagamento();

    alert("Atendimento veterinário cadastrado com sucesso! 🩺");
});

// ==============================
// LIMPAR FORMULÁRIO
// ==============================

vetForm.addEventListener("reset", function() {
    setTimeout(() => {
        atualizarProcedimentos();
        atualizarFormaPagamento();

        valorComissaoInput.disabled = !tipoComissaoInput.value;

        petSelect.innerHTML = '<option value="">Selecione um pet</option>';
        petSelect.disabled = true;
    }, 0);
});

// ==============================
// CRIAR CARTÃO
// ==============================

function criarCartaoAtendimento(item) {
    const card = criarElemento("article", "vet-card");

    const cabecalho = criarElemento("div", "vet-card-header");
    const principal = criarElemento("div", "vet-card-principal");

    const pet = pets.find(
        p => String(p.id) === String(item.petId)
    );

    const foto = criarElemento("img", "vet-card-foto");
    foto.src = pet?.foto || "img/logo-petsitter-transparente.png";
    foto.alt = `Foto de ${item.petNome || "pet"}`;

    if (pet?.foto) {
        foto.classList.add("pet-foto-ampliavel");
        foto.tabIndex = 0;
        foto.setAttribute("role", "button");
        foto.setAttribute(
            "aria-label",
            `Ampliar foto de ${item.petNome || "pet"}`
        );
        foto.title = "Clique para ampliar a foto";
    }

    foto.onerror = function() {
        this.onerror = null;
        this.src = "img/logo-petsitter-transparente.png";
        this.classList.remove("pet-foto-ampliavel");
        this.removeAttribute("role");
        this.removeAttribute("tabindex");
    };

    const identificacao = criarElemento("div", "vet-card-identificacao");

    identificacao.appendChild(
        criarElemento("h4", "vet-card-nome", item.petNome || "Pet")
    );

    identificacao.appendChild(
        criarElemento("p", "vet-card-tutor", `Tutor: ${item.tutorNome || "-"}`)
    );

    identificacao.appendChild(
        criarElemento("span", "vet-card-categoria", item.categoria || "Atendimento")
    );

    principal.append(foto, identificacao);

    const status = criarElemento("span", "vet-status");
    const statusAtual = item.status || "Agendado";

    status.textContent = statusAtual;

    if (statusAtual === "Concluído") {
        status.classList.add("vet-status-concluido");
    } else if (statusAtual === "Cancelado") {
        status.classList.add("vet-status-cancelado");
    } else {
        status.classList.add("vet-status-agendado");
    }

    cabecalho.append(principal, status);

    const resumo = criarElemento("div", "vet-card-resumo");

    adicionarInformacao(resumo, "Data", formatarData(item.data));
    adicionarInformacao(resumo, "Horário", item.horario || "-");
    adicionarInformacao(resumo, "Exame / procedimento", item.procedimento || "-");

    // VALOR: todas as informações ficam agrupadas no mesmo card.
    const blocoValor = criarElemento("div", "vet-info-item vet-info-valor");

    blocoValor.appendChild(
        criarElemento("span", "vet-info-label", "Valor")
    );

    const subtotal = obterSubtotalAtendimento(item);
    const desconto = obterDescontoAtendimento(item);
    const total = obterTotalAtendimento(item);

    const valores = criarElemento("div", "vet-info-value vet-valores-detalhados");

    valores.appendChild(
        criarElemento("span", "vet-valor-subtotal",
            `Subtotal: ${formatarMoeda(subtotal)}`)
    );

    valores.appendChild(
        criarElemento("span", "vet-valor-desconto",
            `Desconto: ${formatarMoeda(desconto)}`)
    );

    valores.appendChild(
        criarElemento("strong", "vet-valor-final",
            `Valor final: ${formatarMoeda(total)}`)
    );

    blocoValor.appendChild(valores);
    resumo.appendChild(blocoValor);

    const detalhes = criarElemento("div", "vet-card-detalhes");
    detalhes.hidden = true;

    const grade = criarElemento("div", "vet-info-grid");

    adicionarInformacao(grade, "Categoria", item.categoria);
    adicionarInformacao(grade, "Veterinário", item.veterinario);
    adicionarInformacao(grade, "Clínica / laboratório", item.clinica);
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
        "Forma de pagamento",
        item.formaPagamento || "Não informado"
    );

    adicionarInformacao(
        grade,
        "Banco do pagamento",
        item.bancoPagamento || "Não informado"
    );

    if (item.formaPagamento === "Cartão de crédito") {
        adicionarInformacao(
            grade,
            "Parcelamento",
            `${Number(item.parcelasPagamento) || 1}x`
        );
    }

    detalhes.appendChild(grade);

    adicionarDetalheTexto(
        detalhes,
        "Resultado ou laudo",
        item.resultado,
        "vet-card-resultado"
    );

    adicionarDetalheTexto(
        detalhes,
        "Observações",
        item.observacoes,
        "vet-card-observacoes"
    );

    const acoes = criarElemento("div", "vet-card-acoes");

    const botaoDetalhes = criarElemento(
        "button",
        "btn-detalhes-vet",
        "Ler mais"
    );

    botaoDetalhes.type = "button";
    botaoDetalhes.dataset.acao = "detalhes";

    const botaoStatus = criarElemento(
        "button",
        "btn-status",
        "Alterar status"
    );

    botaoStatus.type = "button";
    botaoStatus.dataset.acao = "status";
    botaoStatus.dataset.id = item.id;

    const botaoExcluir = criarElemento(
        "button",
        "btn-excluir-agenda",
        "Excluir"
    );

    botaoExcluir.type = "button";
    botaoExcluir.dataset.acao = "excluir";
    botaoExcluir.dataset.id = item.id;

    botaoDetalhes.addEventListener("click", () => {
        detalhes.hidden = !detalhes.hidden;
        botaoDetalhes.textContent = detalhes.hidden ? "Ler mais" : "Ler menos";
    });

    acoes.append(botaoDetalhes, botaoStatus, botaoExcluir);

    card.append(cabecalho, resumo, detalhes, acoes);

    return card;
}

// ==============================
// LISTAGEM E FILTROS
// ==============================

function atualizarAgenda() {
    vetCards.innerHTML = "";

    atendimentos = carregarDados(CHAVE_VET_AGENDA);

    if (!Array.isArray(atendimentos)) {
        atendimentos = [];
    }

    pets = carregarDados(PET_KEY);

    if (!Array.isArray(pets)) {
        pets = [];
    }

    const dataSelecionada = filtroData.value;
    const statusSelecionado = filtroStatus.value;
    const busca = normalizarTexto(filtroBusca.value);

    const filtrados = atendimentos
        .filter(item => !dataSelecionada || item.data === dataSelecionada)
        .filter(item => !statusSelecionado || item.status === statusSelecionado)
        .filter(item => {
            if (!busca) return true;

            const texto = normalizarTexto([
                item.petNome,
                item.tutorNome,
                item.categoria,
                item.procedimento,
                item.veterinario,
                item.clinica,
                item.resultado,
                item.observacoes
            ].join(" "));

            return texto.includes(busca);
        })
        .sort((a, b) => {
            const dataA = `${a.data || ""} ${a.horario || ""}`;
            const dataB = `${b.data || ""} ${b.horario || ""}`;

            return dataA.localeCompare(dataB);
        });

    if (filtrados.length === 0) {
        const vazio = criarElemento(
            "p",
            "empty-table",
            "Nenhum atendimento encontrado."
        );

        vetCards.appendChild(vazio);
    }

    filtrados.forEach(item => {
        vetCards.appendChild(criarCartaoAtendimento(item));
    });

    atualizarResumo();
}

// ==============================
// RESUMO
// ==============================

function atualizarResumo() {
    const pendentes = atendimentos.filter(
        item => (item.status || "Agendado") === "Agendado"
    );

    const concluidos = atendimentos.filter(
        item => item.status === "Concluído"
    );

    document.getElementById("totalAtendimentos").textContent =
        atendimentos.length;

    document.getElementById("atendimentosPendentes").textContent =
        pendentes.length;

    document.getElementById("atendimentosConcluidos").textContent =
        concluidos.length;
}

// ==============================
// CLIQUE PARA AMPLIAR FOTO
// ==============================

vetCards.addEventListener("click", function(event) {
    const foto = event.target.closest(".pet-foto-ampliavel");

    if (!foto) return;

    abrirFotoVet(foto.src, foto.alt);
});

vetCards.addEventListener("keydown", function(event) {
    const foto = event.target.closest(".pet-foto-ampliavel");

    if (
        foto &&
        (event.key === "Enter" || event.key === " ")
    ) {
        event.preventDefault();
        abrirFotoVet(foto.src, foto.alt);
    }
});

// ==============================
// ALTERAR STATUS E EXCLUIR
// ==============================

vetCards.addEventListener("click", function(event) {
    const botao = event.target.closest("button[data-acao]");

    if (!botao) return;

    const acao = botao.dataset.acao;
    const id = botao.dataset.id;

    if (acao === "status") {
        const item = atendimentos.find(
            atendimento => String(atendimento.id) === String(id)
        );

        if (!item) return;

        const opcoes = ["Agendado", "Concluído", "Cancelado"];
        const statusAtual = item.status || "Agendado";

        const atual = opcoes.indexOf(statusAtual);
        const proximo = opcoes[(atual + 1) % opcoes.length];

        const confirmar = confirm(
            `Deseja alterar o status de "${statusAtual}" para "${proximo}"?`
        );

        if (!confirmar) return;

        const anterior = item.status;
        item.status = proximo;

        if (!salvarAtendimentos()) {
            item.status = anterior;
            return;
        }

        atualizarAgenda();
        return;
    }

    if (acao === "excluir") {
        const confirmar = confirm(
            "Deseja realmente excluir este atendimento?"
        );

        if (!confirmar) return;

        const anteriores = atendimentos;

        atendimentos = atendimentos.filter(
            item => String(item.id) !== String(id)
        );

        if (!salvarAtendimentos()) {
            atendimentos = anteriores;
            return;
        }

        const excluido = anteriores.find(item => String(item.id) === String(id));
        if (excluido) excluirRegistroFuncionarioVinculado(excluido);

        atualizarAgenda();

        alert("Atendimento excluído com sucesso.");
    }
});

// ==============================
// FILTROS
// ==============================

filtroData.addEventListener("change", atualizarAgenda);
filtroStatus.addEventListener("change", atualizarAgenda);
filtroBusca.addEventListener("input", atualizarAgenda);

// ==============================
// ATUALIZAÇÃO DE DADOS
// ==============================

window.addEventListener("storage", function(event) {
    if (
        event.key === CLIENT_KEY ||
        event.key === PET_KEY ||
        event.key === CHAVE_VET_AGENDA ||
        event.key === CHAVE_FUNCIONARIOS
    ) {
        atualizarClientes();
        atualizarAgenda();

        if (event.key === CHAVE_FUNCIONARIOS) {
            atualizarSelectFuncionarios();
        }
    }
});

window.addEventListener("pageshow", function() {
    atualizarClientes();
    atualizarAgenda();
});

// ==============================
// INICIALIZAÇÃO
// ==============================

atualizarClientes();
atualizarProcedimentos();
atualizarSelectFuncionarios();
atualizarFormaPagamento();
atualizarAgenda();
