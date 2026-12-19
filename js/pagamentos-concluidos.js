
import supabase from "./supabase.js";

const TABELA = "pagamentos_concluidos";

const elementos = {
    form: document.getElementById("pcForm"),
    pet: document.getElementById("pcPet"),
    tutor: document.getElementById("pcTutor"),
    descricao: document.getElementById("pcDescricao"),
    valorTotal: document.getElementById("pcValorTotal"),
    valorRecebido: document.getElementById("pcValorRecebido"),
    data: document.getElementById("pcData"),
    banco: document.getElementById("pcBanco"),
    observacao: document.getElementById("pcObservacao"),
    lista: document.getElementById("pcLista"),
    busca: document.getElementById("pcBusca"),
    filtroStatus: document.getElementById("pcFiltroStatus"),
    aviso: document.getElementById("pcAviso"),
    salvar: document.getElementById("pcSalvar"),
    ajudaValor: document.getElementById("pcAjudaValor")
};

let pets = [];
let clientes = [];
let registros = [];
let carregando = false;

const moeda = valor => Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
});

// Converte valores digitados com vírgula ou ponto decimal.
function converterValor(valor) {
    const texto = String(valor ?? "")
        .trim()
        .replace(/\s/g, "")
        .replace(/[R$]/g, "");

    if (!texto) return NaN;

    if (texto.includes(",") && texto.includes(".")) {
        return Number(texto.replace(/\./g, "").replace(",", "."));
    }

    if (texto.includes(",")) {
        return Number(texto.replace(",", "."));
    }

    return Number(texto);
}

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

function mostrarAviso(mensagem, tipo = "sucesso") {
    elementos.aviso.textContent = mensagem;
    elementos.aviso.className = `pc-aviso ${tipo}`;
    elementos.aviso.hidden = false;

    elementos.aviso.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

function ocultarAviso() {
    elementos.aviso.hidden = true;
    elementos.aviso.textContent = "";
}

function obterTutorDoPet(pet) {
    const cliente = clientes.find(item =>
        String(item.id) === String(pet.cliente_id)
    );

    return cliente?.nome || "Tutor não informado";
}

function formatarData(data) {
    if (!data) return "Não informada";

    const partes = String(data).slice(0, 10).split("-");

    if (partes.length !== 3) return data;

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function dataHoje() {
    const agora = new Date();

    const local = new Date(
        agora.getTime() - agora.getTimezoneOffset() * 60000
    );

    return local.toISOString().slice(0, 10);
}

// ==============================
// AGRUPAR COMBINADOS
// ==============================

function agruparCombinados() {
    const grupos = new Map();

    registros.forEach(registro => {
        const chave = registro.contrato_id;

        if (!grupos.has(chave)) {
            grupos.set(chave, {
                contratoId: chave,
                petId: registro.pet_id,
                petNome: registro.pet_nome,
                tutorNome: registro.tutor_nome,
                descricao: registro.descricao || "",
                valorTotal: Number(registro.valor_total) || 0,
                pagamentos: []
            });
        }

        grupos.get(chave).pagamentos.push(registro);
    });

    return [...grupos.values()].map(grupo => {
        const recebidoReal = grupo.pagamentos.reduce(
            (total, item) => total + (Number(item.valor_pago) || 0),
            0
        );

        const registroMaisRecente = [...grupo.pagamentos].sort(
            (a, b) => String(b.created_at || "").localeCompare(
                String(a.created_at || "")
            )
        )[0];

        const statusManual = registroMaisRecente?.status_manual;

        let recebido = recebidoReal;

        if (statusManual === "Pago") {
            recebido = grupo.valorTotal;
        } else if (statusManual === "Pendente") {
            recebido = 0;
        }

        const restante = Math.max(0, grupo.valorTotal - recebido);

        const status = recebido <= 0
            ? "Pendente"
            : restante <= 0
                ? "Pago"
                : "Parcial";

        grupo.recebido = recebido;
        grupo.recebidoReal = recebidoReal;
        grupo.restante = restante;
        grupo.status = status;

        grupo.pagamentos.sort((a, b) =>
            String(b.data_pagamento || "").localeCompare(
                String(a.data_pagamento || "")
            )
        );

        return grupo;
    }).sort((a, b) => {
        const dataA = a.pagamentos[0]?.created_at || "";
        const dataB = b.pagamentos[0]?.created_at || "";

        return String(dataB).localeCompare(String(dataA));
    });
}

function encontrarCombinadoAberto(petId) {
    return agruparCombinados()
        .filter(grupo =>
            String(grupo.petId) === String(petId) &&
            grupo.restante > 0
        )
        .sort((a, b) => {
            const dataA = a.pagamentos[0]?.created_at || "";
            const dataB = b.pagamentos[0]?.created_at || "";

            return String(dataB).localeCompare(String(dataA));
        })[0] || null;
}

// ==============================
// CARREGAR PETS E CLIENTES
// ==============================

async function carregarPetsEClientes() {
    const [resultadoPets, resultadoClientes] = await Promise.all([
        supabase
            .from("pets")
            .select("id, nome, cliente_id")
            .order("id", { ascending: false }),

        supabase
            .from("clientes")
            .select("id, nome")
            .order("id", { ascending: false })
    ]);

    if (resultadoPets.error) throw resultadoPets.error;
    if (resultadoClientes.error) throw resultadoClientes.error;

    pets = resultadoPets.data || [];
    clientes = resultadoClientes.data || [];

    elementos.pet.innerHTML =
        '<option value="">Selecione um animal</option>';

    pets.forEach(pet => {
        const opcao = document.createElement("option");

        opcao.value = String(pet.id);
        opcao.textContent = pet.nome || "Pet sem nome";

        elementos.pet.appendChild(opcao);
    });

    if (!pets.length) {
        elementos.pet.innerHTML =
            '<option value="">Nenhum pet cadastrado</option>';
    }
}

// ==============================
// CARREGAR REGISTROS
// ==============================

async function carregarRegistros() {
    const { data, error } = await supabase
        .from(TABELA)
        .select("*")
        .order("created_at", { ascending: false });

    if (error) throw error;

    registros = data || [];

    atualizarTela();
}

// ==============================
// ATUALIZAR CAMPOS DO PET
// ==============================

function atualizarCamposDoPet() {
    const pet = pets.find(item =>
        String(item.id) === String(elementos.pet.value)
    );

    if (!pet) {
        elementos.tutor.value = "";
        elementos.ajudaValor.textContent =
            "Informe o valor total combinado.";

        elementos.valorTotal.readOnly = false;
        elementos.descricao.readOnly = false;

        elementos.valorTotal.value = "";
        elementos.descricao.value = "";

        return;
    }

    elementos.tutor.value = obterTutorDoPet(pet);

    const combinado = encontrarCombinadoAberto(pet.id);

    if (combinado) {
        elementos.valorTotal.value = combinado.valorTotal.toFixed(2);
        elementos.descricao.value = combinado.descricao;

        elementos.valorTotal.readOnly = true;
        elementos.descricao.readOnly = true;

        elementos.ajudaValor.textContent =
            `Combinado existente. Saldo restante: ${moeda(combinado.restante)}. O novo recebimento será adicionado ao histórico.`;
    } else {
        elementos.valorTotal.value = "";
        elementos.descricao.value = "";

        elementos.valorTotal.readOnly = false;
        elementos.descricao.readOnly = false;

        elementos.ajudaValor.textContent =
            "Novo combinado para este animal.";
    }
}

// ==============================
// INDICADORES
// ==============================

function atualizarIndicadores(grupos) {
    const totalRecebido = grupos.reduce(
        (soma, grupo) => soma + grupo.recebido,
        0
    );

    const totalPendente = grupos.reduce(
        (soma, grupo) => soma + grupo.restante,
        0
    );

    const quitados = grupos.filter(
        grupo => grupo.status === "Pago"
    ).length;

    document.getElementById("pcTotalRecebido").textContent =
        moeda(totalRecebido);

    document.getElementById("pcTotalPendente").textContent =
        moeda(totalPendente);

    document.getElementById("pcTotalCombinados").textContent =
        grupos.length;

    document.getElementById("pcTotalQuitados").textContent =
        quitados;
}

// ==============================
// RENDERIZAR LISTA
// ==============================

function renderizarLista() {
    const busca = elementos.busca.value
        .trim()
        .toLocaleLowerCase("pt-BR");

    const filtro = elementos.filtroStatus.value;

    const grupos = agruparCombinados().filter(grupo => {
        const texto = `
            ${grupo.petNome}
            ${grupo.tutorNome}
            ${grupo.descricao}
        `.toLocaleLowerCase("pt-BR");

        const correspondeBusca =
            !busca || texto.includes(busca);

        const correspondeStatus =
            filtro === "todos" || grupo.status === filtro;

        return correspondeBusca && correspondeStatus;
    });

    if (!grupos.length) {
        elementos.lista.innerHTML = `
            <p class="empty-table">
                ${registros.length
                    ? "Nenhum combinado corresponde aos filtros."
                    : "Nenhum pagamento cadastrado ainda."}
            </p>
        `;

        return;
    }

    elementos.lista.innerHTML = grupos.map(grupo => {
        const classeStatus = grupo.status.toLowerCase();

        const pagamentosHTML = grupo.pagamentos.map(pagamento => `
            <div class="pc-pagamento-item">
                <div>
                    <strong>${moeda(pagamento.valor_pago)}</strong>

                    <span>
                        ${formatarData(pagamento.data_pagamento)}
                        ·
                        ${escaparHTML(pagamento.banco || "Banco não informado")}
                    </span>

                    ${pagamento.observacao
                        ? `<small>${escaparHTML(pagamento.observacao)}</small>`
                        : ""}
                </div>

                <button
                    type="button"
                    class="pc-excluir-pagamento"
                    data-id="${escaparHTML(pagamento.id)}"
                    aria-label="Excluir este pagamento"
                    title="Excluir pagamento"
                >Excluir</button>
            </div>
        `).join("");

        const progresso = grupo.valorTotal > 0
            ? Math.min(100, (grupo.recebido / grupo.valorTotal) * 100)
            : 0;

        return `
            <article class="pc-combinado">

                <div class="pc-combinado-topo">
                    <div>
                        <h4>🐶 ${escaparHTML(grupo.petNome)}</h4>

                        <p>
                            ${escaparHTML(grupo.tutorNome || "Tutor não informado")}
                        </p>

                        ${grupo.descricao
                            ? `<small>${escaparHTML(grupo.descricao)}</small>`
                            : ""}
                    </div>

                    <div class="pc-controle-status">
                        <span class="pc-status ${classeStatus}">
                            ${grupo.status}
                        </span>

                        <div class="pc-botoes-status">
                            <button
                                type="button"
                                class="pc-btn-status pc-btn-pago ${grupo.status === "Pago" ? "ativo" : ""}"
                                data-contrato="${escaparHTML(grupo.contratoId)}"
                                data-status="Pago"
                            >
                                ✓ Pago
                            </button>

                            <button
                                type="button"
                                class="pc-btn-status pc-btn-pendente ${grupo.status === "Pendente" ? "ativo" : ""}"
                                data-contrato="${escaparHTML(grupo.contratoId)}"
                                data-status="Pendente"
                            >
                                Pendente
                            </button>
                        </div>
                    </div>
                </div>

                <div class="pc-valores">
                    <div>
                        <span>Valor combinado</span>
                        <strong>${moeda(grupo.valorTotal)}</strong>
                    </div>

                    <div>
                        <span>Já recebido</span>
                        <strong>${moeda(grupo.recebido)}</strong>
                    </div>

                    <div>
                        <span>Falta receber</span>
                        <strong>${moeda(grupo.restante)}</strong>
                    </div>
                </div>

                <div class="pc-progresso"
                     aria-label="Progresso do pagamento">
                    <span style="width:${progresso}%"></span>
                </div>

                <div class="pc-historico">
                    <h5>
                        Histórico de recebimentos (${grupo.pagamentos.length})
                    </h5>

                    ${pagamentosHTML}
                </div>

            </article>
        `;
    }).join("");
}

function atualizarTela() {
    const grupos = agruparCombinados();

    atualizarIndicadores(grupos);
    renderizarLista();
}

// ==============================
// LIMPAR FORMULÁRIO
// ==============================

function limparFormulario() {
    elementos.form.reset();

    elementos.valorRecebido.value = "0";
    elementos.data.value = dataHoje();

    elementos.valorTotal.readOnly = false;
    elementos.descricao.readOnly = false;

    elementos.ajudaValor.textContent =
        "Informe o valor total combinado.";

    ocultarAviso();
}

// ==============================
// SALVAR REGISTRO
// ==============================

async function salvarRegistro(evento) {
    evento.preventDefault();

    ocultarAviso();

    if (carregando) return;

    const pet = pets.find(item =>
        String(item.id) === String(elementos.pet.value)
    );

    const valorTotalInformado = converterValor(elementos.valorTotal.value);
    const valorPago = converterValor(elementos.valorRecebido.value);
    const dataPagamento = elementos.data.value || null;

    if (!pet) {
        mostrarAviso("Selecione um animal cadastrado.", "erro");
        return;
    }

    if (!Number.isFinite(valorPago) || valorPago < 0) {
        mostrarAviso("Informe um valor recebido válido.", "erro");
        return;
    }

    if (valorPago > 0 && !dataPagamento) {
        mostrarAviso(
            "Informe a data em que o pagamento foi recebido.",
            "erro"
        );
        return;
    }

    const grupoExistente = encontrarCombinadoAberto(pet.id);

    let valorTotal;
    let contratoId;
    let petNome;
    let tutorNome;
    let descricao;

    if (grupoExistente) {
        valorTotal = grupoExistente.valorTotal;
        contratoId = grupoExistente.contratoId;
        petNome = grupoExistente.petNome;
        tutorNome = grupoExistente.tutorNome;
        descricao = grupoExistente.descricao;

        if (valorPago > grupoExistente.restante + 0.009) {
            mostrarAviso(
                `O valor informado ultrapassa o saldo restante de ${moeda(grupoExistente.restante)}.`,
                "erro"
            );
            return;
        }
    } else {
        if (
            !Number.isFinite(valorTotalInformado) ||
            valorTotalInformado <= 0
        ) {
            mostrarAviso(
                "Informe um valor total combinado maior que zero.",
                "erro"
            );
            return;
        }

        if (valorPago > valorTotalInformado + 0.009) {
            mostrarAviso(
                "O valor recebido não pode ser maior que o valor total combinado.",
                "erro"
            );
            return;
        }

        valorTotal = valorTotalInformado;
        contratoId = crypto.randomUUID();
        petNome = pet.nome || "Pet sem nome";
        tutorNome = obterTutorDoPet(pet);
        descricao = elementos.descricao.value.trim() || null;
    }

    const novoRegistro = {
        contrato_id: contratoId,
        pet_id: String(pet.id),
        pet_nome: petNome,
        tutor_nome: tutorNome,
        descricao: descricao,
        valor_total: valorTotal,
        valor_pago: valorPago,
        data_pagamento: valorPago > 0 ? dataPagamento : null,
        banco: valorPago > 0
            ? (elementos.banco.value.trim() || null)
            : null,
        observacao: elementos.observacao.value.trim() || null,
        status_manual: null
    };

    carregando = true;

    elementos.salvar.disabled = true;
    elementos.salvar.textContent = "Salvando...";

    try {
        const { error } = await supabase
            .from(TABELA)
            .insert(novoRegistro);

        if (error) throw error;

        await carregarRegistros();

        limparFormulario();

        mostrarAviso(
            grupoExistente
                ? "Pagamento adicionado ao histórico com sucesso!"
                : "Novo combinado cadastrado com sucesso!"
        );

    } catch (erro) {
        console.error("Erro ao salvar pagamento:", erro);

        console.error("Detalhes do erro:", {
            code: erro.code,
            message: erro.message,
            details: erro.details,
            hint: erro.hint
        });

        mostrarAviso(
            `Erro do Supabase: ${erro.message || "Erro desconhecido"}`,
            "erro"
        );

    } finally {
        carregando = false;

        elementos.salvar.disabled = false;
        elementos.salvar.textContent = "Salvar registro";
    }
}

// ==============================
// ALTERAR SITUAÇÃO DO COMBINADO
// ==============================

async function atualizarStatusCombinado(contratoId, status) {
    if (!["Pago", "Pendente"].includes(status)) return;

    try {
        const { error } = await supabase
            .from(TABELA)
            .update({ status_manual: status })
            .eq("contrato_id", contratoId);

        if (error) throw error;

        await carregarRegistros();

        mostrarAviso(
            status === "Pago"
                ? "Combinado marcado como pago!"
                : "Combinado marcado como pendente!"
        );

    } catch (erro) {
        console.error("Erro ao atualizar situação:", erro);

        mostrarAviso(
            `Não foi possível atualizar a situação: ${erro.message || "Erro desconhecido"}`,
            "erro"
        );
    }
}

// ==============================
// EXCLUIR PAGAMENTO
// ==============================

async function excluirPagamento(id) {
    const registro = registros.find(item =>
        String(item.id) === String(id)
    );

    if (!registro) return;

    const confirmar = confirm(
        `Deseja excluir este registro de pagamento de ${moeda(registro.valor_pago)}?`
    );

    if (!confirmar) return;

    try {
        const { error } = await supabase
            .from(TABELA)
            .delete()
            .eq("id", id);

        if (error) throw error;

        await carregarRegistros();

        atualizarCamposDoPet();

        mostrarAviso("Registro de pagamento excluído.");

    } catch (erro) {
        console.error("Erro ao excluir pagamento:", erro);

        mostrarAviso(
            `Não foi possível excluir: ${erro.message || "Erro desconhecido"}`,
            "erro"
        );
    }
}

// ==============================
// EVENTOS
// ==============================

elementos.pet.addEventListener(
    "change",
    atualizarCamposDoPet
);

elementos.form.addEventListener(
    "submit",
    salvarRegistro
);

elementos.busca.addEventListener(
    "input",
    renderizarLista
);

elementos.filtroStatus.addEventListener(
    "change",
    renderizarLista
);

elementos.form.addEventListener("reset", () => {
    setTimeout(() => {
        elementos.valorRecebido.value = "0";
        elementos.data.value = dataHoje();

        elementos.valorTotal.readOnly = false;
        elementos.descricao.readOnly = false;

        elementos.ajudaValor.textContent =
            "Informe o valor total combinado.";

        ocultarAviso();

        atualizarCamposDoPet();
    }, 0);
});

elementos.lista.addEventListener("click", evento => {
    const excluir = evento.target.closest(
        ".pc-excluir-pagamento"
    );

    if (excluir) {
        excluirPagamento(excluir.dataset.id);
    }
});

elementos.lista.addEventListener("click", evento => {
    const botaoStatus = evento.target.closest(".pc-btn-status");

    if (!botaoStatus) return;

    atualizarStatusCombinado(
        botaoStatus.dataset.contrato,
        botaoStatus.dataset.status
    );
});

// ==============================
// INICIALIZAÇÃO
// ==============================

async function iniciar() {
    elementos.data.value = dataHoje();

    try {
        await carregarPetsEClientes();
        await carregarRegistros();

        atualizarCamposDoPet();

    } catch (erro) {
        console.error(
            "Erro ao iniciar Pagamentos Concluídos:",
            erro
        );

        console.error("Detalhes da inicialização:", {
            code: erro.code,
            message: erro.message,
            details: erro.details,
            hint: erro.hint
        });

        elementos.pet.innerHTML =
            '<option value="">Erro ao carregar pets</option>';

        elementos.lista.innerHTML = `
            <p class="empty-table">
                Não foi possível carregar os dados.
                Verifique a conexão com o Supabase.
            </p>
        `;

        mostrarAviso(
            `Falha ao conectar ao Supabase: ${erro.message || "Erro desconhecido"}`,
            "erro"
        );
    }
}

iniciar();
