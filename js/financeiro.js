const CHAVE_RESERVAS = "hotelPetReservas";
const CHAVE_DESPESAS = "hotelPetDespesas";
const CHAVE_BANHO = "petsitterAgendaBanho";
const CHAVE_VET = "petsitterAgendaVet";
const CHAVE_PETS = "hotelPetAnimais";
const CHAVE_CLIENTES = "hotelPetClientes";
const CHAVE_CREDITOS = "petsitterCreditosClientes";
const CHAVE_HISTORICO_RESERVAS = "hotelPetHistoricoFinanceiroReservas";
const CHAVE_AJUSTES_FINANCEIROS = "hotelPetAjustesFinanceiros";

const CHAVE_FUNCIONARIOS = "petsitterFuncionarios";
const CHAVE_REGISTROS_FUNCIONARIOS = "petsitterRegistrosFuncionarios";

const despesaForm = document.getElementById("despesaForm");

const pagamentosCards = document.getElementById("pagamentosCards");
const despesasCards = document.getElementById("despesasCards");
const banhoCards = document.getElementById("banhoCards");
const vetCards = document.getElementById("vetCards");

const creditoAdicionarForm = document.getElementById("creditoAdicionarForm");
const creditoAdicionarCliente = document.getElementById("creditoAdicionarCliente");
const creditoAdicionarPet = document.getElementById("creditoAdicionarPet");
const creditoAdicionarValor = document.getElementById("creditoAdicionarValor");
const creditoAdicionarData = document.getElementById("creditoAdicionarData");

const creditoUtilizarForm = document.getElementById("creditoUtilizarForm");
const creditoUtilizarCliente = document.getElementById("creditoUtilizarCliente");
const creditoUtilizarPet = document.getElementById("creditoUtilizarPet");
const creditoUtilizarDescricao = document.getElementById("creditoUtilizarDescricao");
const creditoUtilizarValor = document.getElementById("creditoUtilizarValor");
const creditoUtilizarData = document.getElementById("creditoUtilizarData");

const creditoResumoCards = document.getElementById("creditoResumoCards");
const creditoHistoricoCards = document.getElementById("creditoHistoricoCards");

const arquivadosArea = document.getElementById("arquivadosArea");
const arquivadosCards = document.getElementById("arquivadosCards");
const btnVerArquivados = document.getElementById("btnVerArquivados");
const btnExcluirArquivados = document.getElementById("btnExcluirArquivados");

const receitaModo = document.getElementById("receitaModo");
const receitaManualArea = document.getElementById("receitaManualArea");
const receitaValorManual = document.getElementById("receitaValorManual");
const receitaAplicar = document.getElementById("receitaAplicar");

const saldoModo = document.getElementById("saldoModo");
const saldoManualArea = document.getElementById("saldoManualArea");
const saldoValorManual = document.getElementById("saldoValorManual");
const saldoAplicar = document.getElementById("saldoAplicar");

// ==============================
// CARREGAR DADOS
// ==============================

function carregarLista(chave) {
    try {
        const dados = JSON.parse(localStorage.getItem(chave));
        return Array.isArray(dados) ? dados : [];
    } catch {
        return [];
    }
}

let reservas = carregarLista(CHAVE_RESERVAS);
let despesas = carregarLista(CHAVE_DESPESAS);
let servicosBanho = carregarLista(CHAVE_BANHO);
let atendimentosVet = carregarLista(CHAVE_VET);

let funcionarios = carregarLista(CHAVE_FUNCIONARIOS);
let registrosFuncionarios = carregarLista(CHAVE_REGISTROS_FUNCIONARIOS);
let movimentacoesCreditos = carregarLista(CHAVE_CREDITOS);

function salvarDespesas() {
    localStorage.setItem(CHAVE_DESPESAS, JSON.stringify(despesas));
}

function moeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function dataFormatada(data) {
    if (!data) return "-";

    const partes = String(data).split("-");

    if (partes.length !== 3) return "-";

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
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

// ==============================
// AJUSTES FINANCEIROS
// ==============================

function carregarAjustesFinanceiros() {
    try {
        return JSON.parse(
            localStorage.getItem(CHAVE_AJUSTES_FINANCEIROS)
        ) || {};
    } catch {
        return {};
    }
}

function salvarAjustesFinanceiros(ajustes) {
    localStorage.setItem(
        CHAVE_AJUSTES_FINANCEIROS,
        JSON.stringify(ajustes)
    );
}

function configurarAjustesFinanceiros() {
    const ajustes = carregarAjustesFinanceiros();

    if (receitaModo) {
        receitaModo.value = ajustes.receitaModo || "automatico";
    }

    if (saldoModo) {
        saldoModo.value = ajustes.saldoModo || "automatico";
    }

    if (receitaValorManual && ajustes.receitaValorManual !== undefined) {
        receitaValorManual.value = ajustes.receitaValorManual;
    }

    if (saldoValorManual && ajustes.saldoValorManual !== undefined) {
        saldoValorManual.value = ajustes.saldoValorManual;
    }

    atualizarVisibilidadeAjustes();
}

function atualizarVisibilidadeAjustes() {
    if (receitaManualArea && receitaModo) {
        receitaManualArea.hidden = receitaModo.value !== "manual";
    }

    if (saldoManualArea && saldoModo) {
        saldoManualArea.hidden = saldoModo.value !== "manual";
    }
}

// ==============================
// EVENTOS DOS AJUSTES
// ==============================

function configurarEventosAjustes() {
    if (receitaModo) {
        receitaModo.addEventListener("change", () => {
            const ajustes = carregarAjustesFinanceiros();

            ajustes.receitaModo = receitaModo.value;

            delete ajustes.receitaZeradaAte;

            salvarAjustesFinanceiros(ajustes);
            atualizarVisibilidadeAjustes();
            atualizarFinanceiro();
        });
    }

    if (saldoModo) {
        saldoModo.addEventListener("change", () => {
            const ajustes = carregarAjustesFinanceiros();

            ajustes.saldoModo = saldoModo.value;

            delete ajustes.saldoZeradoAte;

            salvarAjustesFinanceiros(ajustes);
            atualizarVisibilidadeAjustes();
            atualizarFinanceiro();
        });
    }

    if (receitaAplicar) {
        receitaAplicar.addEventListener("click", () => {
            const valor = Number(receitaValorManual?.value);

            if (
                !receitaValorManual ||
                receitaValorManual.value.trim() === "" ||
                !Number.isFinite(valor) ||
                valor < 0
            ) {
                alert("Informe um valor válido para a receita.");
                return;
            }

            const ajustes = carregarAjustesFinanceiros();

            ajustes.receitaModo = "manual";
            ajustes.receitaValorManual = valor;

            delete ajustes.receitaZeradaAte;

            salvarAjustesFinanceiros(ajustes);

            if (receitaModo) {
                receitaModo.value = "manual";
            }

            atualizarVisibilidadeAjustes();
            atualizarFinanceiro();

            alert("Valor manual da receita aplicado!");
        });
    }

    if (saldoAplicar) {
        saldoAplicar.addEventListener("click", () => {
            const valor = Number(saldoValorManual?.value);

            if (
                !saldoValorManual ||
                saldoValorManual.value.trim() === "" ||
                !Number.isFinite(valor)
            ) {
                alert("Informe um valor válido para o saldo.");
                return;
            }

            const ajustes = carregarAjustesFinanceiros();

            ajustes.saldoModo = "manual";
            ajustes.saldoValorManual = valor;

            delete ajustes.saldoZeradoAte;

            salvarAjustesFinanceiros(ajustes);

            if (saldoModo) {
                saldoModo.value = "manual";
            }

            atualizarVisibilidadeAjustes();
            atualizarFinanceiro();

            alert("Valor manual do saldo aplicado!");
        });
    }
}

// ==============================
// ZERAR INDICADORES INDIVIDUAIS
// ==============================

function zerarIndicador(tipo) {
    const ajustes = carregarAjustesFinanceiros();
    const valoresAtuais = calcularValoresFinanceiros();

    const configuracoes = {
        receita: {
            chave: "receitaZeradaAte",
            valor: valoresAtuais.receita,
            nome: "receita recebida"
        },
        pendente: {
            chave: "pendenteZeradoAte",
            valor: valoresAtuais.pendente,
            nome: "valores a receber"
        },
        despesas: {
            chave: "despesasZeradasAte",
            valor: valoresAtuais.despesas,
            nome: "total de despesas"
        },
        saldo: {
            chave: "saldoZeradoAte",
            valor: valoresAtuais.saldo,
            nome: "saldo atual"
        }
    };

    const configuracao = configuracoes[tipo];

    if (!configuracao) return;

    const confirmar = confirm(
        `Deseja zerar somente o indicador "${configuracao.nome}"?\n\n` +
        "Os cadastros e históricos continuarão salvos.\n" +
        "Os novos lançamentos continuarão sendo contabilizados."
    );

    if (!confirmar) return;

    ajustes[configuracao.chave] = configuracao.valor;

    try {
        salvarAjustesFinanceiros(ajustes);
        atualizarFinanceiro();

        alert(
            `O indicador "${configuracao.nome}" foi zerado com sucesso!`
        );
    } catch (erro) {
        console.error("Erro ao zerar indicador:", erro);
        alert("Não foi possível zerar esse indicador.");
    }
}

function configurarBotoesZerar() {
    document.querySelectorAll("[data-zerar-indicador]").forEach(botao => {
        botao.addEventListener("click", () => {
            zerarIndicador(botao.dataset.zerarIndicador);
        });
    });
}

function aplicarZeramento(valor, valorZerado, permitirNegativo = false) {
    const resultado = Number(valor || 0) - Number(valorZerado || 0);

    return permitirNegativo
        ? resultado
        : Math.max(0, resultado);
}

// ==============================
// IDENTIFICAR NOME DO PET
// ==============================

function obterNomePet(item) {
    const pets = carregarLista(CHAVE_PETS);

    const petEncontrado = pets.find(pet =>
        String(pet.id) === String(item.petId)
    );

    return (
        item.petNome ||
        item.nomePet ||
        petEncontrado?.nome ||
        "Pet não informado"
    );
}

// ==============================
// IDENTIFICAR NOME DO TUTOR
// ==============================

function obterNomeTutor(item) {
    return (
        item.tutorNome ||
        item.nomeTutor ||
        item.tutor ||
        item.clienteNome ||
        "Tutor não informado"
    );
}

// ==============================
// DATAS DO PARCELAMENTO
// ==============================

function obterDataPagamento(data) {
    if (!data) return null;

    const partes = String(data).split("-");

    if (partes.length !== 3) return null;

    const ano = Number(partes[0]);
    const mes = Number(partes[1]);
    const dia = Number(partes[2]);

    if (
        !Number.isInteger(ano) ||
        !Number.isInteger(mes) ||
        !Number.isInteger(dia) ||
        mes < 1 || mes > 12 ||
        dia < 1 || dia > 31
    ) {
        return null;
    }

    const dataValida = new Date(ano, mes - 1, dia);

    if (
        dataValida.getFullYear() !== ano ||
        dataValida.getMonth() !== mes - 1 ||
        dataValida.getDate() !== dia
    ) {
        return null;
    }

    return dataValida;
}

function formatarMesAno(data) {
    return data.toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric"
    });
}

// ==============================
// CONFIRMAR ÚLTIMA PARCELA PAGA
// ==============================

function marcarUltimaParcelaPaga(tipo, indice) {
    let lista;
    let chave;

    if (tipo === "reserva") {
        lista = reservas;
        chave = CHAVE_RESERVAS;
    } else if (tipo === "banho") {
        lista = servicosBanho;
        chave = CHAVE_BANHO;
    } else if (tipo === "vet") {
        lista = atendimentosVet;
        chave = CHAVE_VET;
    } else {
        return;
    }

    const registro = lista[indice];

    if (!registro) return;

    if (registro.ultimaParcelaPaga) {
        alert("A última parcela já está marcada como paga.");
        return;
    }

    const confirmar = confirm(
        "Confirma que o cliente realizou o pagamento da última parcela?"
    );

    if (!confirmar) return;

    registro.ultimaParcelaPaga = true;
    registro.dataUltimaParcelaPaga =
        new Date().toISOString().split("T")[0];

    try {
        localStorage.setItem(chave, JSON.stringify(lista));

        atualizarFinanceiro();

        alert("Última parcela marcada como paga!");
    } catch (erro) {
        console.error(erro);

        registro.ultimaParcelaPaga = false;
        delete registro.dataUltimaParcelaPaga;

        alert("Não foi possível salvar a confirmação.");
    }
}

// ==============================
// EVENTOS DOS BOTÕES DE QUITAÇÃO
// ==============================

function configurarEventosQuitacao(container) {
    if (!container) return;

    container.addEventListener("click", evento => {
        const botao = evento.target.closest(
            ".btn-marcar-parcela-paga"
        );

        if (!botao) return;

        const tipo = botao.dataset.tipo;
        const indice = Number(botao.dataset.indice);

        if (!Number.isInteger(indice) || indice < 0) return;

        marcarUltimaParcelaPaga(tipo, indice);
    });
}

configurarEventosQuitacao(pagamentosCards);
configurarEventosQuitacao(banhoCards);
configurarEventosQuitacao(vetCards);

// ==============================
// DETALHES DO PARCELAMENTO
// ==============================

function obterDetalhesParcelamento(registro, valorBase, tipo, indice) {
    if (registro.formaPagamento !== "Cartão de crédito") {
        return "";
    }

    const parcelas = Math.max(
        1,
        Number(registro.parcelasPagamento) || 1
    );

    if (parcelas <= 1) return "";

    const dataInicial = tipo === "reserva"
        ? registro.dataReserva
        : registro.dataPagamento;

    const dataInicio = obterDataPagamento(dataInicial);

    const campoData = tipo !== "reserva" ? `
        <div class="financeiro-valor-item financeiro-data-parcelamento">
            <label for="dataParcelamento-${tipo}-${indice}">
                Data de início do parcelamento
            </label>

            <input
                type="date"
                id="dataParcelamento-${tipo}-${indice}"
                class="campo-data-parcelamento"
                data-indice="${indice}"
                data-tipo="${tipo}"
                value="${escaparHTML(registro.dataPagamento || "")}"
            >
        </div>
    ` : "";

    if (!dataInicio) {
        if (tipo === "reserva") {
            return `
                <div class="financeiro-parcelamento">
                    <p class="financeiro-aviso-parcelamento">
                        A data de cadastro desta reserva não está disponível.
                        Não foi possível calcular a última parcela.
                    </p>
                </div>
            `;
        }

        return `
            <div class="financeiro-parcelamento">
                ${campoData}

                <p class="financeiro-aviso-parcelamento">
                    Informe a data em que o pagamento no cartão foi realizado
                    para calcular a última parcela.
                </p>
            </div>
        `;
    }

    const valor = Math.max(0, Number(valorBase) || 0);
    const valorParcela = valor / parcelas;

    const dataUltimaParcela = new Date(
        dataInicio.getFullYear(),
        dataInicio.getMonth() + parcelas - 1,
        1
    );

    const hoje = new Date();

    const mesAtual =
        hoje.getFullYear() * 12 + hoje.getMonth();

    const mesUltimaParcela =
        dataUltimaParcela.getFullYear() * 12 +
        dataUltimaParcela.getMonth();

    const diferencaMeses = mesUltimaParcela - mesAtual;

    let aviso = "";

    if (registro.ultimaParcelaPaga) {
        aviso = `
            <p class="financeiro-aviso-parcelamento">
                Última parcela marcada como paga!
            </p>
        `;
    } else if (diferencaMeses === 0) {
        aviso = `
            <p class="financeiro-aviso-parcelamento">
                Atenção: a última parcela está prevista para este mês!
            </p>
        `;
    } else if (diferencaMeses === 1) {
        aviso = `
            <p class="financeiro-aviso-parcelamento">
                Atenção: a última parcela está prevista para o próximo mês!
            </p>
        `;
    } else if (diferencaMeses < 0) {
        aviso = `
            <p class="financeiro-aviso-parcelamento">
                A data prevista da última parcela já passou.
                Confirme se o cliente realizou o pagamento.
            </p>
        `;
    }

    let botaoConfirmacao = "";

    if (!registro.ultimaParcelaPaga && diferencaMeses <= 0) {
        botaoConfirmacao = `
            <button
                type="button"
                class="btn-marcar-parcela-paga"
                data-tipo="${tipo}"
                data-indice="${indice}"
                style="
                    width: 100%;
                    max-width: 100%;
                    box-sizing: border-box;
                    margin-top: 12px;
                    padding: 11px;
                    border: none;
                    border-radius: 8px;
                    background: #EB9933;
                    color: white;
                    font-weight: 600;
                    cursor: pointer;
                "
            >
                Marcar última parcela como paga
            </button>
        `;
    }

    return `
        <div class="financeiro-parcelamento">
            ${campoData}

            <div class="financeiro-valor-item">
                <span>Início do pagamento</span>
                <strong>${escaparHTML(formatarMesAno(dataInicio))}</strong>
            </div>

            <div class="financeiro-valor-item">
                <span>Valor de cada parcela</span>
                <strong>${moeda(valorParcela)}</strong>
            </div>

            <div class="financeiro-valor-item">
                <span>Última parcela</span>
                <strong>${escaparHTML(formatarMesAno(dataUltimaParcela))}</strong>
            </div>

            ${aviso}
            ${botaoConfirmacao}
        </div>
    `;
}

// ==============================
// SALVAR DATA DO PARCELAMENTO
// ==============================

function salvarDataParcelamento(tipo, indice, novaData) {
    let lista;
    let chave;

    if (tipo === "reserva") return;

    if (tipo === "banho") {
        lista = servicosBanho;
        chave = CHAVE_BANHO;
    } else if (tipo === "vet") {
        lista = atendimentosVet;
        chave = CHAVE_VET;
    } else {
        return;
    }

    const registro = lista[indice];

    if (!registro) return;

    if (novaData && !obterDataPagamento(novaData)) {
        alert("Informe uma data válida.");
        atualizarFinanceiro();
        return;
    }

    registro.dataPagamento = novaData;

    try {
        localStorage.setItem(chave, JSON.stringify(lista));
        atualizarFinanceiro();
    } catch (erro) {
        console.error(erro);
        alert("Não foi possível salvar a data do parcelamento.");
    }
}

function configurarEventosDataParcelamento(container) {
    if (!container) return;

    container.addEventListener("change", evento => {
        const campo = evento.target.closest(
            ".campo-data-parcelamento"
        );

        if (!campo) return;

        const tipo = campo.dataset.tipo;
        const indice = Number(campo.dataset.indice);

        if (!Number.isInteger(indice) || indice < 0) return;

        salvarDataParcelamento(
            tipo,
            indice,
            campo.value
        );
    });
}

configurarEventosDataParcelamento(banhoCards);
configurarEventosDataParcelamento(vetCards);

// ==============================
// PAGAMENTOS DAS HOSPEDAGENS
// ==============================

function obterValoresPagamento(reserva) {
    const total = Math.max(0, Number(reserva.valorTotal) || 0);

    const pago = Math.min(
        total,
        Math.max(0, Number(reserva.valorPago) || 0)
    );

    const restante = Math.max(0, total - pago);

    let status;

    if (restante === 0) {
        status = "Pago";
    } else if (pago > 0) {
        status = "Parcial";
    } else {
        status = "Pendente";
    }

    return { total, pago, restante, status };
}

// ==============================
// FORMA DE PAGAMENTO
// ==============================

function obterFormaPagamentoHospedagem(reserva) {
    const forma = reserva.formaPagamento || "Não informado";

    if (forma === "Cartão de crédito") {
        const parcelas = Math.max(
            1,
            Number(reserva.parcelasPagamento) || 1
        );

        return `${forma} — ${parcelas}x`;
    }

    return forma;
}

function obterFormaPagamento(registro, valorBase) {
    const forma = registro.formaPagamento || "Não informado";

    if (forma === "Cartão de crédito") {
        const parcelas = Math.max(
            1,
            Number(registro.parcelasPagamento) || 1
        );

        if (parcelas > 1) {
            const valorParcela = valorBase / parcelas;

            return `${forma} — ${parcelas}x de ${moeda(valorParcela)}`;
        }
    }

    return forma;
}

// ==============================
// RECEITAS DE BANHO E VETERINÁRIO
// ==============================

function servicoFoiRecebido(item) {
    return Boolean(
        item.formaPagamento &&
        item.status !== "Cancelado" &&
        item.status !== "cancelado"
    );
}

function calcularReceitaServicos(lista) {
    return lista.reduce((total, item) => {
        if (!servicoFoiRecebido(item)) return total;

        return total + (Number(item.valor) || 0);
    }, 0);
}

// ==============================
// CALCULAR VALORES FINANCEIROS
// ==============================

function calcularValoresFinanceiros() {
    reservas = carregarLista(CHAVE_RESERVAS);
    despesas = carregarLista(CHAVE_DESPESAS);
    servicosBanho = carregarLista(CHAVE_BANHO);
    atendimentosVet = carregarLista(CHAVE_VET);

    const historicoReservas = carregarLista(
        CHAVE_HISTORICO_RESERVAS
    );

    const idsReservasAtivas = reservas.map(reserva =>
        String(reserva.id)
    );

    const historicoArquivado = historicoReservas.filter(registro =>
        !idsReservasAtivas.includes(String(registro.id))
    );

    const historicoValido = historicoArquivado.filter(registro =>
        Number(registro.valorPago) > 0
    );

    const receitaReservasAtivas = reservas.reduce((total, reserva) => {
        const pagamento = obterValoresPagamento(reserva);
        return total + pagamento.pago;
    }, 0);

    const receitaBanho = calcularReceitaServicos(servicosBanho);
    const receitaVet = calcularReceitaServicos(atendimentosVet);

    const receitaAutomatica =
        receitaReservasAtivas +
        receitaBanho +
        receitaVet;

    const totalPendente = reservas.reduce((total, reserva) => {
        const pagamento = obterValoresPagamento(reserva);
        return total + pagamento.restante;
    }, 0);

    const totalDespesas = despesas.reduce((total, despesa) => {
        return total + (Number(despesa.valor) || 0);
    }, 0);

    const ajustes = carregarAjustesFinanceiros();

    const receitaManual = Number(ajustes.receitaValorManual);

    const receitaBruta =
        ajustes.receitaModo === "manual" &&
        ajustes.receitaValorManual !== undefined &&
        ajustes.receitaValorManual !== "" &&
        Number.isFinite(receitaManual)
            ? receitaManual
            : receitaAutomatica;

    const saldoAutomatico = receitaAutomatica - totalDespesas;

    const saldoManual = Number(ajustes.saldoValorManual);

    const saldoBruto =
        ajustes.saldoModo === "manual" &&
        ajustes.saldoValorManual !== undefined &&
        ajustes.saldoValorManual !== "" &&
        Number.isFinite(saldoManual)
            ? saldoManual
            : saldoAutomatico;

    return {
        receita: receitaBruta,
        pendente: totalPendente,
        despesas: totalDespesas,
        saldo: saldoBruto,
        historicoValido,
        historicoArquivado
    };
}

// ==============================
// ATUALIZAR INDICADORES
// ==============================

function atualizarFinanceiro() {
    const valores = calcularValoresFinanceiros();
    const ajustes = carregarAjustesFinanceiros();

    const receitaExibida = aplicarZeramento(
        valores.receita,
        ajustes.receitaZeradaAte
    );

    const pendenteExibido = aplicarZeramento(
        valores.pendente,
        ajustes.pendenteZeradoAte
    );

    const despesasExibidas = aplicarZeramento(
        valores.despesas,
        ajustes.despesasZeradasAte
    );

    const saldoExibido = aplicarZeramento(
        valores.saldo,
        ajustes.saldoZeradoAte,
        true
    );

    const elementoRecebido = document.getElementById("totalRecebido");
    const elementoPendente = document.getElementById("totalPendente");
    const elementoDespesas = document.getElementById("totalDespesas");
    const elementoSaldo = document.getElementById("saldoAtual");

    if (elementoRecebido) {
        elementoRecebido.textContent = moeda(receitaExibida);
    }

    if (elementoPendente) {
        elementoPendente.textContent = moeda(pendenteExibido);
    }

    if (elementoDespesas) {
        elementoDespesas.textContent = moeda(despesasExibidas);
    }

    if (elementoSaldo) {
        elementoSaldo.textContent = moeda(saldoExibido);
    }

    const pagamentosCount = document.getElementById("pagamentosCount");
    const despesasCount = document.getElementById("despesasCount");
    const banhoCount = document.getElementById("banhoCount");
    const vetCount = document.getElementById("vetCount");

    if (pagamentosCount) {
        pagamentosCount.textContent =
            `${reservas.length} reservas ativas`;
    }

    if (despesasCount) {
        despesasCount.textContent = `${despesas.length} despesas`;
    }

    if (banhoCount) {
        banhoCount.textContent = `${servicosBanho.length} serviços`;
    }

    if (vetCount) {
        vetCount.textContent = `${atendimentosVet.length} atendimentos`;
    }

    atualizarCartoesPagamentos(valores.historicoArquivado);
    atualizarCartoesBanho();
    atualizarCartoesVet();
    atualizarCartoesDespesas();
    atualizarFuncionarios();

    if (desempenhoFinanceiroArea && !desempenhoFinanceiroArea.hidden) {
        atualizarGraficoDesempenho();
    }
}

// ==============================
// CARTÕES DE PAGAMENTOS
// ==============================

function atualizarCartoesPagamentos(historicoArquivado) {
    if (!pagamentosCards) return;

    pagamentosCards.style.display = "flex";
    pagamentosCards.style.flexDirection = "column";
    pagamentosCards.style.width = "100%";
    pagamentosCards.style.gap = "15px";

    if (reservas.length === 0) {
        pagamentosCards.innerHTML = `
            <p class="mensagem-vazia">
                Nenhuma reserva ativa cadastrada.
            </p>
        `;
    } else {
        pagamentosCards.innerHTML = reservas.map((reserva, indice) => {
            const pagamento = obterValoresPagamento(reserva);

            const valorBaseParcelamento = pagamento.pago > 0
                ? pagamento.pago
                : pagamento.total;

            const detalhesParcelamento = obterDetalhesParcelamento(
                reserva,
                valorBaseParcelamento,
                "reserva",
                indice
            );

            const progresso = pagamento.total > 0
                ? (pagamento.pago / pagamento.total) * 100
                : 0;

            const formaPagamento = obterFormaPagamentoHospedagem(reserva);

            return `
                <div
                    class="financeiro-card"
                    style="width:100%; box-sizing:border-box; flex:0 0 auto;"
                >
                    <div class="financeiro-card-topo">
                        <div>
                            <h3>${escaparHTML(obterNomePet(reserva))}</h3>

                            <small style="font-size:13px; color:#777;">
                                Tutor: ${escaparHTML(obterNomeTutor(reserva))}
                            </small>
                        </div>

                        <span class="status-pagamento">
                            ${pagamento.status}
                        </span>
                    </div>

                    <div class="financeiro-valores">
                        <div class="financeiro-valor-item">
                            <span>Valor total</span>
                            <strong>${moeda(pagamento.total)}</strong>
                        </div>

                        <div class="financeiro-valor-item">
                            <span>Valor recebido</span>
                            <strong>${moeda(pagamento.pago)}</strong>
                        </div>

                        <div class="financeiro-valor-item">
                            <span>Valor restante</span>
                            <strong>${moeda(pagamento.restante)}</strong>
                        </div>
                    </div>

                    <div class="financeiro-progresso">
                        <div class="financeiro-progresso-barra">
                            <span style="width:${progresso}%"></span>
                        </div>
                    </div>

                    <p
                        class="financeiro-forma"
                        style="color:#FFFFFF; margin-top:14px; padding-top:8px;"
                    >
                        ${escaparHTML(formaPagamento)}
                    </p>

                    ${detalhesParcelamento}
                </div>
            `;
        }).join("");
    }

    if (
        !btnVerArquivados ||
        !arquivadosArea ||
        !arquivadosCards
    ) {
        return;
    }

    const quantidade = historicoArquivado.length;
    const arquivadosAbertos =
        btnVerArquivados.dataset.aberto === "true";

    if (quantidade === 0) {
        btnVerArquivados.style.display = "none";
        btnVerArquivados.dataset.aberto = "false";

        arquivadosArea.style.display = "none";
        arquivadosCards.innerHTML = "";

        return;
    }

    btnVerArquivados.style.display = "inline-block";

    btnVerArquivados.textContent = arquivadosAbertos
        ? "Ocultar arquivados"
        : `Ver arquivados (${quantidade})`;

    arquivadosArea.style.display =
        arquivadosAbertos ? "block" : "none";

    if (historicoArquivado.length === 0) {
        arquivadosCards.innerHTML = `
            <p class="mensagem-vazia">
                Nenhuma reserva arquivada encontrada.
            </p>
        `;
        return;
    }

    arquivadosCards.innerHTML = historicoArquivado.map(registro => `
        <div
            class="financeiro-card"
            style="width:100%; box-sizing:border-box; flex:0 0 auto;"
        >
            <div class="financeiro-card-topo">
                <h3>
                    ${escaparHTML(registro.petNome || "Pet não informado")}
                </h3>

                <span class="status-pagamento">Arquivada</span>
            </div>

            <div class="financeiro-valores">
                <div class="financeiro-valor-item">
                    <span>Tutor</span>
                    <strong>
                        ${escaparHTML(obterNomeTutor(registro))}
                    </strong>
                </div>

                <div class="financeiro-valor-item">
                    <span>Valor recebido</span>
                    <strong>${moeda(registro.valorPago)}</strong>
                </div>

                <div class="financeiro-valor-item">
                    <span>Data do pagamento</span>
                    <strong>${dataFormatada(registro.dataPagamento)}</strong>
                </div>

                <div class="financeiro-valor-item">
                    <span>Forma de pagamento</span>
                    <strong>
                        ${escaparHTML(registro.formaPagamento || "Não informado")}
                    </strong>
                </div>
            </div>

            <p class="financeiro-forma">
                Pagamento preservado de uma reserva arquivada.
                Não contabilizado novamente na receita automática.
            </p>
        </div>
    `).join("");
}

// ==============================
// ABRIR E FECHAR ARQUIVADOS
// ==============================

if (btnVerArquivados) {
    btnVerArquivados.addEventListener("click", () => {
        if (!arquivadosArea) return;

        const aberto =
            btnVerArquivados.dataset.aberto === "true";

        btnVerArquivados.dataset.aberto =
            aberto ? "false" : "true";

        atualizarFinanceiro();
    });
}

// ==============================
// EXCLUIR RESERVAS ARQUIVADAS
// ==============================

if (btnExcluirArquivados) {
    btnExcluirArquivados.addEventListener("click", () => {
        const historico = carregarLista(CHAVE_HISTORICO_RESERVAS);

        const reservasAtuais = carregarLista(CHAVE_RESERVAS);

        const idsAtivos = reservasAtuais.map(reserva =>
            String(reserva.id)
        );

        const arquivados = historico.filter(registro =>
            !idsAtivos.includes(String(registro.id))
        );

        if (arquivados.length === 0) {
            alert("Não existem reservas arquivadas para excluir.");
            return;
        }

        const confirmar = confirm(
            `Deseja realmente excluir todos os ${arquivados.length} registros arquivados?\n\n` +
            "Essa ação é permanente e não poderá ser desfeita.\n" +
            "As reservas ativas e as despesas serão preservadas."
        );

        if (!confirmar) return;

        try {
            const historicoAtualizado = historico.filter(registro =>
                idsAtivos.includes(String(registro.id))
            );

            localStorage.setItem(
                CHAVE_HISTORICO_RESERVAS,
                JSON.stringify(historicoAtualizado)
            );

            btnVerArquivados.dataset.aberto = "false";

            atualizarFinanceiro();

            alert("Reservas arquivadas excluídas com sucesso!");
        } catch (erro) {
            console.error("Erro ao excluir arquivados:", erro);
            alert("Não foi possível excluir os registros arquivados.");
        }
    });
}

// ==============================
// CARTÕES DE BANHO
// ==============================

function atualizarCartoesBanho() {
    if (!banhoCards) return;

    const recebidos = servicosBanho
        .map((item, indice) => ({ item, indice }))
        .filter(({ item }) => servicoFoiRecebido(item));

    if (recebidos.length === 0) {
        banhoCards.innerHTML = `
            <p class="mensagem-vazia">
                Nenhum pagamento de banho registrado.
            </p>
        `;
        return;
    }

    banhoCards.innerHTML = recebidos.map(({ item, indice }) => {
        const valor = Number(item.valor) || 0;

        const formaPagamento = obterFormaPagamento(item, valor);

        const detalhesParcelamento = obterDetalhesParcelamento(
            item,
            valor,
            "banho",
            indice
        );

        return `
            <div class="financeiro-card">
                <div class="financeiro-card-topo">
                    <div>
                        <small style="font-size:13px; color:#777;">
                            Tutor: ${escaparHTML(obterNomeTutor(item))}
                        </small>

                        <h3 style="font-size:21px; margin-top:4px;">
                            ${escaparHTML(obterNomePet(item))}
                        </h3>
                    </div>
                </div>

                <div class="financeiro-valores">
                    <div class="financeiro-valor-item">
                        <span>Serviço</span>
                        <strong>
                            ${escaparHTML(item.servico || item.tipo || "Banho")}
                        </strong>
                    </div>

                    <div class="financeiro-valor-item">
                        <span>Data</span>
                        <strong>${dataFormatada(item.data)}</strong>
                    </div>

                    <div class="financeiro-valor-item">
                        <span>Horário</span>
                        <strong>${escaparHTML(item.horario || "-")}</strong>
                    </div>

                    <div class="financeiro-valor-item">
                        <span>Valor recebido</span>
                        <strong>${moeda(valor)}</strong>
                    </div>

                    <div class="financeiro-valor-item">
                        <span>Forma de pagamento</span>
                        <strong>${escaparHTML(formaPagamento)}</strong>
                    </div>
                </div>

                ${detalhesParcelamento}
            </div>
        `;
    }).join("");
}

// ==============================
// CARTÕES VETERINÁRIOS
// ==============================

function atualizarCartoesVet() {
    if (!vetCards) return;

    const recebidos = atendimentosVet
        .map((item, indice) => ({ item, indice }))
        .filter(({ item }) => servicoFoiRecebido(item));

    if (recebidos.length === 0) {
        vetCards.innerHTML = `
            <p class="mensagem-vazia">
                Nenhum pagamento veterinário registrado.
            </p>
        `;
        return;
    }

    vetCards.innerHTML = recebidos.map(({ item, indice }) => {
        const valor = Number(item.valor) || 0;

        const formaPagamento = obterFormaPagamento(item, valor);

        const detalhesParcelamento = obterDetalhesParcelamento(
            item,
            valor,
            "vet",
            indice
        );

        return `
            <div class="financeiro-card">
                <div class="financeiro-card-topo">
                    <div>
                        <small style="font-size:13px; color:#777;">
                            Tutor: ${escaparHTML(obterNomeTutor(item))}
                        </small>

                        <h3 style="font-size:21px; margin-top:4px;">
                            ${escaparHTML(obterNomePet(item))}
                        </h3>
                    </div>
                </div>

                <div class="financeiro-valores">
                    <div class="financeiro-valor-item">
                        <span>Procedimento</span>
                        <strong>
                            ${escaparHTML(item.procedimento || item.categoria || "Veterinário")}
                        </strong>
                    </div>

                    <div class="financeiro-valor-item">
                        <span>Data</span>
                        <strong>${dataFormatada(item.data)}</strong>
                    </div>

                    <div class="financeiro-valor-item">
                        <span>Horário</span>
                        <strong>${escaparHTML(item.horario || "-")}</strong>
                    </div>

                    <div class="financeiro-valor-item">
                        <span>Valor recebido</span>
                        <strong>${moeda(valor)}</strong>
                    </div>

                    <div class="financeiro-valor-item">
                        <span>Forma de pagamento</span>
                        <strong>${escaparHTML(formaPagamento)}</strong>
                    </div>
                </div>

                ${detalhesParcelamento}
            </div>
        `;
    }).join("");
}

// ==============================
// CARTÕES DE DESPESAS
// ==============================

function atualizarCartoesDespesas() {
    if (!despesasCards) return;

    if (despesas.length === 0) {
        despesasCards.innerHTML = `
            <p class="mensagem-vazia">
                Nenhuma despesa cadastrada.
            </p>
        `;
        return;
    }

    despesasCards.innerHTML = despesas.map((despesa, indice) => `
        <div class="financeiro-card">
            <div class="financeiro-card-topo">
                <h3>${escaparHTML(despesa.descricao || "Despesa")}</h3>

                <button
                    type="button"
                    class="btn-excluir"
                    onclick="excluirDespesa(${indice})"
                >
                    Excluir
                </button>
            </div>

            <div class="financeiro-valores">
                <div class="financeiro-valor-item">
                    <span>Categoria</span>
                    <strong>${escaparHTML(despesa.categoria || "-")}</strong>
                </div>

                <div class="financeiro-valor-item">
                    <span>Data</span>
                    <strong>${dataFormatada(despesa.data)}</strong>
                </div>

                <div class="financeiro-valor-item">
                    <span>Valor</span>
                    <strong>${moeda(despesa.valor)}</strong>
                </div>
            </div>
        </div>
    `).join("");
}

// ==============================
// CADASTRAR DESPESA
// ==============================

if (despesaForm) {
    despesaForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const descricao = document.getElementById("despesaDescricao");
        const categoria = document.getElementById("despesaCategoria");
        const valor = document.getElementById("despesaValor");
        const data = document.getElementById("despesaData");

        if (!descricao || !valor || !data) return;

        const novaDespesa = {
            id: Date.now(),
            descricao: descricao.value.trim(),
            categoria: categoria ? categoria.value : "",
            valor: Number(valor.value),
            data: data.value
        };

        if (!novaDespesa.descricao || novaDespesa.valor <= 0) {
            alert("Preencha a descrição e um valor válido.");
            return;
        }

        despesas.push(novaDespesa);

        salvarDespesas();

        despesaForm.reset();

        atualizarFinanceiro();
    });
}

// ==============================
// EXCLUIR DESPESA
// ==============================

function excluirDespesa(indice) {
    if (!confirm("Deseja realmente excluir esta despesa?")) {
        return;
    }

    despesas.splice(indice, 1);

    salvarDespesas();

    atualizarFinanceiro();
}

// ==============================
// FUNCIONÁRIOS E COMISSÕES
// ==============================

const btnFuncionarios = document.getElementById("btnFuncionarios");
const funcionariosArea = document.getElementById("funcionariosArea");

const btnCreditosClientes = document.getElementById("btnCreditosClientes");
const creditosClientesArea = document.getElementById("creditosClientesArea");
const btnDesempenhoFinanceiro = document.getElementById("btnDesempenhoFinanceiro");
const desempenhoFinanceiroArea = document.getElementById("desempenhoFinanceiroArea");
const desempenhoFinanceiroGrafico = document.getElementById("desempenhoFinanceiroGrafico");

const funcionarioForm = document.getElementById("funcionarioForm");
const funcionarioId = document.getElementById("funcionarioId");
const funcionarioNome = document.getElementById("funcionarioNome");
const funcionarioComissao = document.getElementById("funcionarioComissao");
const registroPets = document.getElementById("registroPets");
const btnAdicionarPetRegistro = document.getElementById("btnAdicionarPetRegistro");
const btnConfirmarPetsRegistro = document.getElementById("btnConfirmarPetsRegistro");
const registroPetsSelecionadosTexto = document.getElementById("registroPetsSelecionados");

let petsSelecionadosRegistro = [];
let petsSelecaoRegistroConfirmada = false;
let petsDisponiveisFuncionarios = [];
let carregandoPetsFuncionarios = null;
let petsFuncionariosCarregados = false;
const funcionariosCards = document.getElementById("funcionariosCards");

const tituloFormFuncionario = document.getElementById("tituloFormFuncionario");
const btnSalvarFuncionario = document.getElementById("btnSalvarFuncionario");
const btnCancelarEdicaoFuncionario = document.getElementById("btnCancelarEdicaoFuncionario");

const registroFuncionarioForm = document.getElementById("registroFuncionarioForm");
const registroFuncionario = document.getElementById("registroFuncionario");
const registroData = document.getElementById("registroData");
const registroSetor = document.getElementById("registroSetor");
const registroValor = document.getElementById("registroValor");

// ==============================
// ABRIR E FECHAR FUNCIONÁRIOS
// ==============================

if (btnFuncionarios && funcionariosArea) {
    btnFuncionarios.addEventListener("click", () => {
        funcionariosArea.hidden = !funcionariosArea.hidden;

        btnFuncionarios.textContent = funcionariosArea.hidden
            ? "👥 Funcionários"
            : "✖ Fechar funcionários";

        if (!funcionariosArea.hidden) {
            atualizarFuncionarios();
        }
    });
}

// ==============================
// ABRIR E FECHAR CRÉDITOS DE CLIENTES
// ==============================

if (btnCreditosClientes && creditosClientesArea) {
    btnCreditosClientes.addEventListener("click", () => {
        creditosClientesArea.hidden = !creditosClientesArea.hidden;

        btnCreditosClientes.textContent = creditosClientesArea.hidden
            ? "💳 Créditos de clientes"
            : "✖ Fechar créditos";

        if (!creditosClientesArea.hidden) {
            configurarFormulariosCreditos();
            atualizarCreditos();
        }
    });
}

// ==============================
// GRÁFICO DE DESEMPENHO FINANCEIRO
// ==============================

function dataParaMes(data) {
    if (!data) return null;
    const partes = String(data).split("-");
    if (partes.length < 2) return null;

    const ano = Number(partes[0]);
    const mes = Number(partes[1]);
    if (!ano || mes < 1 || mes > 12) return null;

    return `${ano}-${String(mes).padStart(2, "0")}`;
}

function atualizarGraficoDesempenho() {
    if (!desempenhoFinanceiroGrafico) return;

    const hoje = new Date();
    const meses = [];

    for (let i = 5; i >= 0; i--) {
        const data = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1);
        const chave = `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, "0")}`;
        meses.push({
            chave,
            nome: data.toLocaleDateString("pt-BR", { month: "short" }).replace(".", ""),
            receita: 0,
            despesas: 0
        });
    }

    const porMes = Object.fromEntries(meses.map(mes => [mes.chave, mes]));

    carregarLista(CHAVE_RESERVAS).forEach(reserva => {
        const valor = Math.max(0, Number(reserva.valorPago) || 0);
        const mes = dataParaMes(reserva.dataPagamento || reserva.dataEntrada || reserva.dataCadastro);
        if (mes && porMes[mes]) porMes[mes].receita += valor;
    });

    [CHAVE_BANHO, CHAVE_VET].forEach(chave => {
        carregarLista(chave).forEach(item => {
            if (!servicoFoiRecebido(item)) return;
            const mes = dataParaMes(item.data || item.dataAtendimento || item.dataCadastro);
            if (mes && porMes[mes]) porMes[mes].receita += Math.max(0, Number(item.valor) || 0);
        });
    });

    carregarLista(CHAVE_DESPESAS).forEach(despesa => {
        const mes = dataParaMes(despesa.data);
        if (mes && porMes[mes]) porMes[mes].despesas += Math.max(0, Number(despesa.valor) || 0);
    });

    const maior = Math.max(
        1,
        ...meses.flatMap(mes => [mes.receita, mes.despesas, Math.abs(mes.receita - mes.despesas)])
    );

    desempenhoFinanceiroGrafico.innerHTML = meses.map(mes => {
        const saldo = mes.receita - mes.despesas;
        const barras = [
            { nome: "Receita", valor: mes.receita, cor: "#EB9933" },
            { nome: "Despesas", valor: mes.despesas, cor: "#D9534F" },
            { nome: "Saldo", valor: saldo, cor: "#369B69" }
        ];

        return `
            <div style="flex:1; min-width:65px; max-width:110px; text-align:center;">
                <div style="height:205px; display:flex; align-items:flex-end; justify-content:center; gap:4px;">
                    ${barras.map(barra => {
                        const altura = barra.valor === 0 ? 0 : Math.max(3, Math.abs(barra.valor) / maior * 175);
                        return `
                            <div title="${barra.nome}: ${moeda(barra.valor)}"
                                style="width:25%; max-width:24px; height:${altura}px; background:${barra.cor}; border-radius:5px 5px 0 0;">
                            </div>
                        `;
                    }).join("")}
                </div>
                <strong style="display:block; font-size:12px; margin-top:8px; text-transform:capitalize;">
                    ${escaparHTML(mes.nome)}
                </strong>
                <small style="display:block; color:#777; font-size:10px;">${mes.chave.slice(0, 4)}</small>
                <small style="display:block; font-size:10px; margin-top:4px;">Saldo: ${moeda(saldo)}</small>
            </div>
        `;
    }).join("");
}

// ==============================
// ABRIR E FECHAR DESEMPENHO FINANCEIRO
// ==============================

if (btnDesempenhoFinanceiro && desempenhoFinanceiroArea) {
    btnDesempenhoFinanceiro.addEventListener("click", () => {
        desempenhoFinanceiroArea.hidden = !desempenhoFinanceiroArea.hidden;

        btnDesempenhoFinanceiro.textContent = desempenhoFinanceiroArea.hidden
            ? "📊 Ver desempenho"
            : "✖ Fechar desempenho";

        if (!desempenhoFinanceiroArea.hidden) {
            atualizarGraficoDesempenho();
        }
    });
}

// ==============================
// DATA ATUAL
// ==============================

function obterDataHoje() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

if (registroData && !registroData.value) {
    registroData.value = obterDataHoje();
}

// ==============================
// SALVAR FUNCIONÁRIO
// ==============================

function salvarFuncionarios() {
    localStorage.setItem(
        CHAVE_FUNCIONARIOS,
        JSON.stringify(funcionarios)
    );
}

function salvarRegistrosFuncionarios() {
    localStorage.setItem(
        CHAVE_REGISTROS_FUNCIONARIOS,
        JSON.stringify(registrosFuncionarios)
    );
}

// ==============================
// CADASTRAR E EDITAR FUNCIONÁRIO
// ==============================

if (funcionarioForm) {
    funcionarioForm.addEventListener("submit", event => {
        event.preventDefault();

        const nome = funcionarioNome.value.trim();
        const comissao = Number(funcionarioComissao.value);
        const idEdicao = funcionarioId.value;

        if (!nome) {
            alert("Informe o nome do funcionário.");
            return;
        }

        if (
            funcionarioComissao.value.trim() === "" ||
            !Number.isFinite(comissao) ||
            comissao < 0 ||
            comissao > 100
        ) {
            alert("Informe uma comissão entre 0% e 100%.");
            return;
        }

        try {
            if (idEdicao) {
                const funcionario = funcionarios.find(item =>
                    String(item.id) === String(idEdicao)
                );

                if (!funcionario) {
                    alert("Funcionário não encontrado.");
                    return;
                }

                funcionario.nome = nome;
                funcionario.comissao = comissao;

                salvarFuncionarios();

                alert("Funcionário atualizado com sucesso!");
            } else {
                funcionarios.push({
                    id: Date.now(),
                    nome,
                    comissao
                });

                salvarFuncionarios();

                alert("Funcionário cadastrado com sucesso!");
            }

            limparFormularioFuncionario();
            atualizarFuncionarios();

        } catch (erro) {
            console.error("Erro ao salvar funcionário:", erro);
            alert("Não foi possível salvar o funcionário.");
        }
    });
}

function limparFormularioFuncionario() {
    if (!funcionarioForm) return;

    funcionarioForm.reset();
    funcionarioId.value = "";

    tituloFormFuncionario.textContent = "Cadastrar funcionário";
    btnSalvarFuncionario.textContent = "Cadastrar funcionário";

    btnCancelarEdicaoFuncionario.hidden = true;
}

if (btnCancelarEdicaoFuncionario) {
    btnCancelarEdicaoFuncionario.addEventListener("click", () => {
        limparFormularioFuncionario();
    });
}

// ==============================
// EDITAR E EXCLUIR FUNCIONÁRIO
// ==============================

if (funcionariosCards) {
    funcionariosCards.addEventListener("click", event => {
        const botaoEditar = event.target.closest(".btn-editar-funcionario");
        const botaoExcluir = event.target.closest(".btn-excluir-funcionario");

        if (botaoEditar) {
            const id = botaoEditar.dataset.id;

            const funcionario = funcionarios.find(item =>
                String(item.id) === String(id)
            );

            if (!funcionario) return;

            funcionarioId.value = funcionario.id;
            funcionarioNome.value = funcionario.nome;
            funcionarioComissao.value = funcionario.comissao;

            tituloFormFuncionario.textContent = "Editar funcionário";
            btnSalvarFuncionario.textContent = "Salvar alterações";
            btnCancelarEdicaoFuncionario.hidden = false;

            funcionarioNome.focus();

            return;
        }

        if (botaoExcluir) {
            const id = botaoExcluir.dataset.id;

            const funcionario = funcionarios.find(item =>
                String(item.id) === String(id)
            );

            if (!funcionario) return;

            const confirmar = confirm(
                `Deseja excluir o funcionário ${funcionario.nome}?\n\n` +
                "Os registros de trabalho e as comissões anteriores serão preservados."
            );

            if (!confirmar) return;

            funcionarios = funcionarios.filter(item =>
                String(item.id) !== String(id)
            );

            salvarFuncionarios();
            limparFormularioFuncionario();
            atualizarFuncionarios();
        }
    });
}

// ==============================
// REGISTRAR DIA TRABALHADO
// ==============================

if (registroFuncionarioForm) {
    registroFuncionarioForm.addEventListener("submit", event => {
        event.preventDefault();

        const idFuncionario = registroFuncionario.value;
        const data = registroData.value;
        const setor = registroSetor.value;
        const valor = Number(registroValor.value);

        if (petsSelecionadosRegistro.length > 0 && !petsSelecaoRegistroConfirmada) {
            alert("Confirme a seleção dos animais antes de registrar o trabalho.");
            return;
        }

        const petsIds = [...petsSelecionadosRegistro];

        const funcionario = funcionarios.find(item =>
            String(item.id) === String(idFuncionario)
        );

        if (!funcionario) {
            alert("Selecione um funcionário cadastrado.");
            return;
        }

        if (!obterDataPagamento(data)) {
            alert("Informe uma data válida.");
            return;
        }

        if (!setor) {
            alert("Selecione o setor em que o funcionário trabalhou.");
            return;
        }

        if (
            registroValor.value.trim() === "" ||
            !Number.isFinite(valor) ||
            valor <= 0
        ) {
            alert("Informe um valor de serviço válido.");
            return;
        }

        const porcentagem = Number(funcionario.comissao) || 0;
        const valorComissao = valor * (porcentagem / 100);

        const novoRegistro = {
            id: Date.now(),
            funcionarioId: funcionario.id,
            funcionarioNome: funcionario.nome,
            data,
            setor,
            petsIds,
            valorServico: valor,
            comissaoPorcentagem: porcentagem,
            valorComissao
        };

        try {
            registrosFuncionarios.push(novoRegistro);
            salvarRegistrosFuncionarios();

            registroFuncionarioForm.reset();
            petsSelecionadosRegistro = [];
            petsSelecaoRegistroConfirmada = false;
            atualizarResumoPetsRegistro();
            registroData.value = obterDataHoje();

            atualizarFuncionarios();

            alert("Trabalho registrado com sucesso!");
        } catch (erro) {
            console.error("Erro ao registrar trabalho:", erro);

            registrosFuncionarios = registrosFuncionarios.filter(item =>
                String(item.id) !== String(novoRegistro.id)
            );

            alert("Não foi possível registrar o trabalho.");
        }
    });
}

// ==============================
// EXCLUIR REGISTRO DE TRABALHO
// ==============================

if (registrosFuncionariosCards) {
    registrosFuncionariosCards.addEventListener("click", event => {
        const botaoRemoverPet = event.target.closest("[data-acao=\"remover-pet-registro\"]");
        if (botaoRemoverPet) {
            event.preventDefault();
            event.stopPropagation();

            const registroId = String(botaoRemoverPet.dataset.registroId || "");
            const petId = String(botaoRemoverPet.dataset.petId || "");
            if (!registroId || !petId) return;

            registrosFuncionarios = carregarLista(CHAVE_REGISTROS_FUNCIONARIOS);
            const indiceRegistro = registrosFuncionarios.findIndex(item => String(item.id) === registroId);
            if (indiceRegistro === -1) {
                alert("Não foi possível localizar esse registro de trabalho.");
                return;
            }

            const registro = registrosFuncionarios[indiceRegistro];
            const petsAtuais = Array.isArray(registro.petsIds) ? registro.petsIds : [];
            if (!petsAtuais.some(id => String(id) === petId)) {
                alert("Esse animal não está mais vinculado a este registro.");
                atualizarRegistrosFuncionarios();
                return;
            }

            const pet = petsDisponiveisFuncionarios.find(item => String(item.id) === petId);
            const nomePet = pet ? pet.nome : "este animal";
            if (!confirm(`Deseja excluir ${nomePet} deste registro de trabalho? O dia trabalhado será mantido.`)) return;

            registro.petsIds = petsAtuais.filter(id => String(id) !== petId);
            salvarRegistrosFuncionarios();
            atualizarRegistrosFuncionarios();
            return;
        }

        const botao = event.target.closest(".btn-excluir-registro-funcionario");
        if (!botao) return;

        event.preventDefault();
        const id = botao.dataset.id;
        const confirmar = confirm("Deseja excluir este registro de trabalho?");
        if (!confirmar) return;

        registrosFuncionarios = carregarLista(CHAVE_REGISTROS_FUNCIONARIOS)
            .filter(item => String(item.id) !== String(id));
        salvarRegistrosFuncionarios();
        atualizarFuncionarios();
    });
}

// ==============================
// ATUALIZAR ÁREA DE FUNCIONÁRIOS
// ==============================

// CORREÇÃO:
// Agora os pets são carregados diretamente do localStorage.
// Não depende mais de uma consulta ao Supabase.

async function carregarPetsFuncionarios() {
    if (!registroPets) return;

    if (carregandoPetsFuncionarios) {
        return carregandoPetsFuncionarios;
    }

    carregandoPetsFuncionarios = (async () => {
        try {
            registroPets.innerHTML = '<option value="">Carregando pets...</option>';
            registroPets.disabled = true;

            const clienteSupabase = window.supabase;

if (!clienteSupabase) {
    throw new Error("Conexão com Supabase não disponível.");
}

const { data, error } = await clienteSupabase
    .from("pets")
    .select("id, nome")
    .order("id", { ascending: false });
            if (error) throw error;

            petsDisponiveisFuncionarios = (data || []).map(pet => ({
                id: String(pet.id),
                nome: pet.nome || "Pet sem nome"
            }));

            petsFuncionariosCarregados = true;

            atualizarSelectPetsRegistro();
            atualizarCartoesFuncionarios();
            atualizarRegistrosFuncionarios();

        } catch (erro) {
            console.error("Erro ao carregar pets dos registros de trabalho:", erro);

            registroPets.innerHTML =
                '<option value="">Não foi possível carregar os pets</option>';

            registroPets.disabled = true;

            if (btnAdicionarPetRegistro) {
                btnAdicionarPetRegistro.disabled = true;
            }

        } finally {
            carregandoPetsFuncionarios = null;
        }
    })();

    return carregandoPetsFuncionarios;
}

function atualizarSelectPetsRegistro() {
    if (!registroPets) return;

    if (petsDisponiveisFuncionarios.length === 0) {
        registroPets.innerHTML = '<option value="">Nenhum pet cadastrado</option>';
        registroPets.disabled = true;

        if (btnAdicionarPetRegistro) {
            btnAdicionarPetRegistro.disabled = true;
        }

        return;
    }

    registroPets.innerHTML = `
        <option value="">Selecione um animal</option>
        ${petsDisponiveisFuncionarios.map(pet => `
            <option value="${escaparHTML(pet.id)}">${escaparHTML(pet.nome)}</option>
        `).join("")}
    `;

    registroPets.disabled = false;

    if (btnAdicionarPetRegistro) {
        btnAdicionarPetRegistro.disabled = false;
    }

    atualizarResumoPetsRegistro();
}

function atualizarResumoPetsRegistro() {
    if (!registroPetsSelecionadosTexto) return;

    const nomes = petsSelecionadosRegistro.map(id => {
        const pet = petsDisponiveisFuncionarios.find(item => String(item.id) === String(id));
        return pet ? pet.nome : "Pet não encontrado";
    });

    registroPetsSelecionadosTexto.textContent = nomes.length
        ? `Selecionados: ${nomes.join(", ")}${petsSelecaoRegistroConfirmada ? " ✓" : " (confirme a seleção)"}`
        : "Nenhum animal selecionado";

    if (btnConfirmarPetsRegistro) {
        btnConfirmarPetsRegistro.disabled = nomes.length === 0 || petsSelecaoRegistroConfirmada;
        btnConfirmarPetsRegistro.textContent = petsSelecaoRegistroConfirmada
            ? "Seleção confirmada"
            : "Confirmar seleção";
    }
}

if (btnAdicionarPetRegistro) {
    btnAdicionarPetRegistro.addEventListener("click", () => {
        const id = registroPets?.value;

        if (!id) {
            alert("Selecione um animal primeiro.");
            return;
        }

        if (!petsSelecionadosRegistro.includes(String(id))) {
            petsSelecionadosRegistro.push(String(id));
        }

        petsSelecaoRegistroConfirmada = false;
        atualizarResumoPetsRegistro();
        registroPets.value = "";
    });
}

if (btnConfirmarPetsRegistro) {
    btnConfirmarPetsRegistro.addEventListener("click", () => {
        if (petsSelecionadosRegistro.length === 0) {
            alert("Adicione pelo menos um animal.");
            return;
        }

        petsSelecaoRegistroConfirmada = true;
        atualizarResumoPetsRegistro();
    });
}

function atualizarFuncionarios() {
    funcionarios = carregarLista(CHAVE_FUNCIONARIOS);
    registrosFuncionarios = carregarLista(CHAVE_REGISTROS_FUNCIONARIOS);

    carregarPetsFuncionarios();

    atualizarSelectFuncionarios();
    atualizarCartoesFuncionarios();
    atualizarRegistrosFuncionarios();
}

// ==============================
// ATUALIZAR SELECT DE FUNCIONÁRIOS
// ==============================

function atualizarSelectFuncionarios() {
    if (!registroFuncionario) return;

    const valorSelecionado = registroFuncionario.value;

    registroFuncionario.innerHTML = `
        <option value="">Selecione o funcionário</option>

        ${funcionarios.map(funcionario => `
            <option value="${escaparHTML(funcionario.id)}">
                ${escaparHTML(funcionario.nome)}
            </option>
        `).join("")}
    `;

    if (funcionarios.some(item =>
        String(item.id) === String(valorSelecionado)
    )) {
        registroFuncionario.value = valorSelecionado;
    }
}

// ==============================
// CARTÕES DE FUNCIONÁRIOS
// ==============================

function atualizarCartoesFuncionarios() {
    if (!funcionariosCards) return;

    if (funcionarios.length === 0) {
        funcionariosCards.innerHTML = `
            <p class="mensagem-vazia">
                Nenhum funcionário cadastrado.
            </p>
        `;
        return;
    }

    funcionariosCards.innerHTML = funcionarios.map(funcionario => {
        return `
        <div class="financeiro-card">

            <div class="financeiro-card-topo">
                <h3>${escaparHTML(funcionario.nome)}</h3>

                <strong style="color:#EB9933;">
                    ${Number(funcionario.comissao).toLocaleString("pt-BR")}% de comissão
                </strong>
            </div>

            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:15px;">

                <button
                    type="button"
                    class="btn-primary btn-editar-funcionario"
                    data-id="${escaparHTML(funcionario.id)}"
                >
                    Editar
                </button>

                <button
                    type="button"
                    class="btn-excluir btn-excluir-funcionario"
                    data-id="${escaparHTML(funcionario.id)}"
                >
                    Excluir
                </button>

            </div>

        </div>
    `;
    }).join("");
}

// ==============================
// HISTÓRICO E TOTAL DE COMISSÕES
// ==============================

function atualizarRegistrosFuncionarios() {
    if (!registrosFuncionariosCards) return;

    const total = registrosFuncionarios.reduce((soma, registro) => {
        return soma + (Number(registro.valorComissao) || 0);
    }, 0);

    if (totalComissoes) {
        totalComissoes.textContent = moeda(total);
    }

    if (registrosFuncionarios.length === 0) {
        registrosFuncionariosCards.innerHTML = `
            <p class="mensagem-vazia">
                Nenhum trabalho registrado.
            </p>
        `;
        return;
    }

    const registrosOrdenados = [...registrosFuncionarios].sort((a, b) =>
        String(b.data || "").localeCompare(String(a.data || ""))
    );

    registrosFuncionariosCards.innerHTML = registrosOrdenados.map(registro => `
        <div class="financeiro-card">

            <div class="financeiro-card-topo">
                <div>
                    <h3>${escaparHTML(registro.funcionarioNome)}</h3>

                    <small style="color:#777;">
                        ${escaparHTML(registro.setor)}
                    </small>
                </div>

                <button
                    type="button"
                    class="btn-excluir btn-excluir-registro-funcionario"
                    data-id="${escaparHTML(registro.id)}"
                >
                    Excluir
                </button>
            </div>

            <div style="margin:10px 0;">
                <strong>🐾 Animais atendidos:</strong>
                <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">
                    ${(registro.petsIds || []).length
                        ? registro.petsIds.map(petId => {
                            const pet = petsDisponiveisFuncionarios.find(item => String(item.id) === String(petId));
                            const nomePet = pet ? pet.nome : "Pet não encontrado";

                            return `<span style="display:inline-flex; align-items:center; gap:6px; padding:4px 8px; border:1px solid #ccc; border-radius:8px;">
                                ${escaparHTML(nomePet)}
                                <button type="button" class="btn-excluir btn-remover-pet-registro" data-acao="remover-pet-registro" data-registro-id="${escaparHTML(registro.id)}" data-pet-id="${escaparHTML(petId)}" style="padding:2px 6px;">Excluir animal</button>
                            </span>`;
                        }).join("")
                        : "Nenhum animal vinculado"}
                </div>
            </div>

            <div class="financeiro-valores">

                <div class="financeiro-valor-item">
                    <span>Data trabalhada</span>
                    <strong>${dataFormatada(registro.data)}</strong>
                </div>

                <div class="financeiro-valor-item">
                    <span>Setor</span>
                    <strong>${escaparHTML(registro.setor)}</strong>
                </div>

                <div class="financeiro-valor-item">
                    <span>Valor do serviço</span>
                    <strong>${moeda(registro.valorServico)}</strong>
                </div>

                <div class="financeiro-valor-item">
                    <span>Comissão aplicada</span>
                    <strong>
                        ${Number(registro.comissaoPorcentagem).toLocaleString("pt-BR")}%
                    </strong>
                </div>

                <div class="financeiro-valor-item">
                    <span>Comissão gerada</span>
                    <strong style="color:#EB9933;">
                        ${moeda(registro.valorComissao)}
                    </strong>
                </div>

            </div>
        </div>
    `).join("");
}

// ==============================
// CRÉDITOS DE CLIENTES
// ==============================

function salvarMovimentacoesCreditos() {
    localStorage.setItem(
        CHAVE_CREDITOS,
        JSON.stringify(movimentacoesCreditos)
    );
}

function obterClienteEPet(clienteId, petId) {
    const clientes = carregarLista(CHAVE_CLIENTES);
    const pets = carregarLista(CHAVE_PETS);

    const cliente = clientes.find(item =>
        String(item.id) === String(clienteId)
    );

    const pet = pets.find(item =>
        String(item.id) === String(petId) &&
        String(item.tutorId) === String(clienteId)
    );

    if (!cliente || !pet) return null;

    return { cliente, pet };
}

function preencherSelectClientesCredito(select) {
    if (!select) return;

    const selecionado = select.value;
    const clientes = carregarLista(CHAVE_CLIENTES);

    select.innerHTML = `
        <option value="">Selecione o cliente</option>
        ${clientes.map(cliente => `
            <option value="${escaparHTML(cliente.id)}">
                ${escaparHTML(cliente.nome)}
            </option>
        `).join("")}
    `;

    if (clientes.some(cliente =>
        String(cliente.id) === String(selecionado)
    )) {
        select.value = selecionado;
    }
}

function preencherPetsCredito(clienteSelect, petSelect) {
    if (!clienteSelect || !petSelect) return;

    const clienteId = clienteSelect.value;
    const selecionado = petSelect.value;
    const pets = carregarLista(CHAVE_PETS).filter(pet =>
        String(pet.tutorId) === String(clienteId)
    );

    if (!clienteId) {
        petSelect.innerHTML = `
            <option value="">Selecione primeiro o cliente</option>
        `;
        petSelect.disabled = true;
        return;
    }

    petSelect.disabled = false;

    if (pets.length === 0) {
        petSelect.innerHTML = `
            <option value="">Nenhum pet cadastrado para este cliente</option>
        `;
        petSelect.disabled = true;
        return;
    }

    petSelect.innerHTML = `
        <option value="">Selecione o pet</option>
        ${pets.map(pet => `
            <option value="${escaparHTML(pet.id)}">
                ${escaparHTML(pet.nome)}
            </option>
        `).join("")}
    `;

    if (pets.some(pet =>
        String(pet.id) === String(selecionado)
    )) {
        petSelect.value = selecionado;
    }
}

function obterChaveCredito(clienteId, petId) {
    return `${String(clienteId)}::${String(petId)}`;
}

function calcularSaldoCredito(clienteId, petId) {
    return movimentacoesCreditos.reduce((saldo, movimento) => {
        if (
            String(movimento.clienteId) !== String(clienteId) ||
            String(movimento.petId) !== String(petId)
        ) {
            return saldo;
        }

        const valor = Number(movimento.valor) || 0;

        if (movimento.tipo === "entrada") return saldo + valor;
        if (movimento.tipo === "utilizacao") return saldo - valor;

        return saldo;
    }, 0);
}

let formulariosCreditosConfigurados = false;

function configurarFormulariosCreditos() {
    preencherSelectClientesCredito(creditoAdicionarCliente);
    preencherSelectClientesCredito(creditoUtilizarCliente);

    preencherPetsCredito(creditoAdicionarCliente, creditoAdicionarPet);
    preencherPetsCredito(creditoUtilizarCliente, creditoUtilizarPet);

    if (formulariosCreditosConfigurados) return;
    formulariosCreditosConfigurados = true;

    creditoAdicionarCliente?.addEventListener("change", () => {
        if (creditoAdicionarPet) creditoAdicionarPet.value = "";
        preencherPetsCredito(creditoAdicionarCliente, creditoAdicionarPet);
    });

    creditoUtilizarCliente?.addEventListener("change", () => {
        if (creditoUtilizarPet) creditoUtilizarPet.value = "";
        preencherPetsCredito(creditoUtilizarCliente, creditoUtilizarPet);
    });

    const hoje = new Date().toISOString().split("T")[0];

    if (creditoAdicionarData && !creditoAdicionarData.value) {
        creditoAdicionarData.value = hoje;
    }

    if (creditoUtilizarData && !creditoUtilizarData.value) {
        creditoUtilizarData.value = hoje;
    }

    creditoAdicionarForm?.addEventListener("submit", event => {
        event.preventDefault();

        const clienteId = creditoAdicionarCliente.value;
        const petId = creditoAdicionarPet.value;
        const valor = Number(creditoAdicionarValor.value);
        const data = creditoAdicionarData.value;
        const dados = obterClienteEPet(clienteId, petId);

        if (!dados) {
            alert("Selecione um cliente e um pet válidos.");
            return;
        }

        if (!Number.isFinite(valor) || valor <= 0 || !data) {
            alert("Informe um valor e uma data válidos.");
            return;
        }

        const novoMovimento = {
            id: `credito-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            tipo: "entrada",
            clienteId: String(dados.cliente.id),
            clienteNome: dados.cliente.nome,
            petId: String(dados.pet.id),
            petNome: dados.pet.nome,
            descricao: "Crédito adicionado",
            valor,
            data
        };

        movimentacoesCreditos.push(novoMovimento);

        try {
            salvarMovimentacoesCreditos();
            creditoAdicionarForm.reset();
            if (creditoAdicionarData) creditoAdicionarData.value = hoje;
            preencherPetsCredito(creditoAdicionarCliente, creditoAdicionarPet);
            atualizarCreditos();
            alert("Crédito adicionado com sucesso!");
        } catch (erro) {
            console.error("Erro ao adicionar crédito:", erro);
            movimentacoesCreditos = movimentacoesCreditos.filter(item =>
                String(item.id) !== String(novoMovimento.id)
            );
            alert("Não foi possível salvar o crédito.");
        }
    });

    creditoUtilizarForm?.addEventListener("submit", event => {
        event.preventDefault();

        const clienteId = creditoUtilizarCliente.value;
        const petId = creditoUtilizarPet.value;
        const descricao = creditoUtilizarDescricao.value.trim();
        const valor = Number(creditoUtilizarValor.value);
        const data = creditoUtilizarData.value;
        const dados = obterClienteEPet(clienteId, petId);

        if (!dados) {
            alert("Selecione um cliente e um pet válidos.");
            return;
        }

        if (!descricao || !Number.isFinite(valor) || valor <= 0 || !data) {
            alert("Preencha a descrição, o valor e a data corretamente.");
            return;
        }

        const saldoDisponivel = calcularSaldoCredito(clienteId, petId);

        if (valor > saldoDisponivel) {
            alert(
                `Saldo insuficiente para este pet.\n\n` +
                `Saldo disponível: ${moeda(saldoDisponivel)}`
            );
            return;
        }

        const novoMovimento = {
            id: `credito-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            tipo: "utilizacao",
            clienteId: String(dados.cliente.id),
            clienteNome: dados.cliente.nome,
            petId: String(dados.pet.id),
            petNome: dados.pet.nome,
            descricao,
            valor,
            data
        };

        movimentacoesCreditos.push(novoMovimento);

        try {
            salvarMovimentacoesCreditos();
            creditoUtilizarForm.reset();
            if (creditoUtilizarData) creditoUtilizarData.value = hoje;
            preencherPetsCredito(creditoUtilizarCliente, creditoUtilizarPet);
            atualizarCreditos();
            alert("Utilização do crédito registrada com sucesso!");
        } catch (erro) {
            console.error("Erro ao utilizar crédito:", erro);
            movimentacoesCreditos = movimentacoesCreditos.filter(item =>
                String(item.id) !== String(novoMovimento.id)
            );
            alert("Não foi possível registrar a utilização.");
        }
    });

    creditoHistoricoCards?.addEventListener("click", event => {
        const botao = event.target.closest(".btn-estornar-credito");
        if (!botao) return;

        const id = botao.dataset.id;
        const movimento = movimentacoesCreditos.find(item =>
            String(item.id) === String(id)
        );

        if (!movimento || movimento.tipo !== "utilizacao") return;

        const confirmar = confirm(
            `Deseja estornar esta utilização de ${moeda(movimento.valor)}?\n\n` +
            "O valor será devolvido ao saldo do pet."
        );

        if (!confirmar) return;

        const listaAnterior = [...movimentacoesCreditos];
        movimentacoesCreditos = movimentacoesCreditos.filter(item =>
            String(item.id) !== String(id)
        );

        try {
            salvarMovimentacoesCreditos();
            atualizarCreditos();
            alert("Utilização estornada. O saldo foi atualizado.");
        } catch (erro) {
            console.error("Erro ao estornar crédito:", erro);
            movimentacoesCreditos = listaAnterior;
            alert("Não foi possível estornar esta utilização.");
        }
    });
}

function atualizarCreditos() {
    if (!creditoResumoCards || !creditoHistoricoCards) return;

    movimentacoesCreditos = carregarLista(CHAVE_CREDITOS);

    const pares = new Map();

    movimentacoesCreditos.forEach(movimento => {
        const chave = obterChaveCredito(
            movimento.clienteId,
            movimento.petId
        );

        if (!pares.has(chave)) {
            pares.set(chave, {
                clienteId: movimento.clienteId,
                petId: movimento.petId,
                clienteNome: movimento.clienteNome || "Cliente não informado",
                petNome: movimento.petNome || "Pet não informado",
                entradas: 0,
                utilizacoes: 0
            });
        }

        const par = pares.get(chave);
        const valor = Number(movimento.valor) || 0;

        if (movimento.tipo === "entrada") par.entradas += valor;
        if (movimento.tipo === "utilizacao") par.utilizacoes += valor;
    });

    if (pares.size === 0) {
        creditoResumoCards.innerHTML = `
            <p class="mensagem-vazia">Nenhum crédito cadastrado.</p>
        `;
    } else {
        creditoResumoCards.innerHTML = [...pares.values()].map(par => {
            const saldo = par.entradas - par.utilizacoes;

            return `
                <div class="financeiro-card">
                    <div class="financeiro-card-topo">
                        <div>
                            <h3>${escaparHTML(par.petNome)}</h3>
                            <small style="color:#777;">
                                Cliente: ${escaparHTML(par.clienteNome)}
                            </small>
                        </div>
                        <strong style="color:${saldo > 0 ? "#16A34A" : "#EB9933"};">
                            ${moeda(saldo)}
                        </strong>
                    </div>

                    <div class="financeiro-valores">
                        <div class="financeiro-valor-item">
                            <span>Total adicionado</span>
                            <strong>${moeda(par.entradas)}</strong>
                        </div>
                        <div class="financeiro-valor-item">
                            <span>Total utilizado</span>
                            <strong>${moeda(par.utilizacoes)}</strong>
                        </div>
                        <div class="financeiro-valor-item">
                            <span>Saldo disponível</span>
                            <strong>${moeda(saldo)}</strong>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }

    if (movimentacoesCreditos.length === 0) {
        creditoHistoricoCards.innerHTML = `
            <p class="mensagem-vazia">Nenhuma movimentação registrada.</p>
        `;
        return;
    }

    const historicoOrdenado = [...movimentacoesCreditos].sort((a, b) =>
        String(b.data || "").localeCompare(String(a.data || "")) ||
        String(b.id || "").localeCompare(String(a.id || ""))
    );

    creditoHistoricoCards.innerHTML = historicoOrdenado.map(movimento => {
        const entrada = movimento.tipo === "entrada";
        const cor = entrada ? "#16A34A" : "#DC2626";
        const sinal = entrada ? "+" : "−";

        return `
            <div class="financeiro-card">
                <div class="financeiro-card-topo">
                    <div>
                        <h3>${entrada ? "Crédito adicionado" : "Crédito utilizado"}</h3>
                        <small style="color:#777;">
                            ${escaparHTML(movimento.clienteNome)} ·
                            ${escaparHTML(movimento.petNome)}
                        </small>
                    </div>
                    <strong style="color:${cor};">
                        ${sinal} ${moeda(movimento.valor)}
                    </strong>
                </div>

                <div class="financeiro-valores">
                    <div class="financeiro-valor-item">
                        <span>Descrição</span>
                        <strong>${escaparHTML(movimento.descricao || "-")}</strong>
                    </div>
                    <div class="financeiro-valor-item">
                        <span>Data</span>
                        <strong>${dataFormatada(movimento.data)}</strong>
                    </div>
                </div>

                ${!entrada ? `
                    <div class="form-actions">
                        <button
                            type="button"
                            class="btn-excluir btn-estornar-credito"
                            data-id="${escaparHTML(movimento.id)}"
                        >
                            Estornar utilização
                        </button>
                    </div>
                ` : ""}
            </div>
        `;
    }).join("");
}

// ==============================
// ATUALIZAÇÕES AUTOMÁTICAS
// ==============================

window.addEventListener("storage", () => {
    atualizarFinanceiro();
    atualizarFuncionarios();
    configurarFormulariosCreditos();
    atualizarCreditos();
});

window.addEventListener("pageshow", () => {
    atualizarFinanceiro();
    atualizarFuncionarios();
    configurarFormulariosCreditos();
    atualizarCreditos();
});

document.addEventListener("DOMContentLoaded", () => {
    atualizarFinanceiro();
    atualizarFuncionarios();
    configurarFormulariosCreditos();
    atualizarCreditos();
});

// ==============================
// INICIALIZAÇÃO
// ==============================

configurarAjustesFinanceiros();
configurarEventosAjustes();
configurarBotoesZerar();

atualizarFinanceiro();
atualizarFuncionarios();
configurarFormulariosCreditos();
atualizarCreditos();
// ========================================
// PAGAMENTO DE FUNCIONÁRIOS
// ========================================

const CHAVE_PAGAMENTOS_FUNCIONARIOS =
    "hotelPetPagamentosFuncionarios";

const btnPagamentosFuncionarios =
    document.getElementById("btnPagamentosFuncionarios");

const pagamentosFuncionariosArea =
    document.getElementById("pagamentosFuncionariosArea");

const pagamentoFuncionarioForm =
    document.getElementById("pagamentoFuncionarioForm");

const pagamentoFuncionarioSelect =
    document.getElementById("pagamentoFuncionarioSelect");

const pagamentoFuncionarioData =
    document.getElementById("pagamentoFuncionarioData");

const pagamentoFuncionarioValor =
    document.getElementById("pagamentoFuncionarioValor");

const pagamentosFuncionariosCards =
    document.getElementById("pagamentosFuncionariosCards");

let pagamentosFuncionarios = carregarLista(
    CHAVE_PAGAMENTOS_FUNCIONARIOS
);

// Abrir e fechar a seção
if (btnPagamentosFuncionarios && pagamentosFuncionariosArea) {
    btnPagamentosFuncionarios.addEventListener("click", () => {
        pagamentosFuncionariosArea.hidden =
            !pagamentosFuncionariosArea.hidden;

        btnPagamentosFuncionarios.textContent =
            pagamentosFuncionariosArea.hidden
                ? "💰 Pagamento de Funcionários"
                : "✖ Fechar pagamentos";

        if (!pagamentosFuncionariosArea.hidden) {
            atualizarSelectPagamentosFuncionarios();
            atualizarPagamentosFuncionarios();
        }
    });
}

// Salvar pagamentos
function salvarPagamentosFuncionarios() {
    localStorage.setItem(
        CHAVE_PAGAMENTOS_FUNCIONARIOS,
        JSON.stringify(pagamentosFuncionarios)
    );
}

// Preencher funcionários cadastrados
function atualizarSelectPagamentosFuncionarios() {
    if (!pagamentoFuncionarioSelect) return;

    funcionarios = carregarLista(CHAVE_FUNCIONARIOS);

    const selecionado = pagamentoFuncionarioSelect.value;

    pagamentoFuncionarioSelect.innerHTML = `
        <option value="">Selecione o funcionário</option>

        ${funcionarios.map(funcionario => `
            <option value="${escaparHTML(funcionario.id)}">
                ${escaparHTML(funcionario.nome)}
            </option>
        `).join("")}
    `;

    if (funcionarios.some(funcionario =>
        String(funcionario.id) === String(selecionado)
    )) {
        pagamentoFuncionarioSelect.value = selecionado;
    }
}

// Converter valores em formato brasileiro
function converterValorPagamentoFuncionario(valor) {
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

// Cadastrar pagamento
if (pagamentoFuncionarioForm) {
    pagamentoFuncionarioForm.addEventListener("submit", event => {
        event.preventDefault();

        funcionarios = carregarLista(CHAVE_FUNCIONARIOS);

        const funcionarioId = pagamentoFuncionarioSelect.value;

        const funcionario = funcionarios.find(item =>
            String(item.id) === String(funcionarioId)
        );

        const data = pagamentoFuncionarioData.value;

        const valor = converterValorPagamentoFuncionario(
            pagamentoFuncionarioValor.value
        );

        if (!funcionario) {
            alert("Selecione um funcionário cadastrado.");
            return;
        }

        if (!obterDataPagamento(data)) {
            alert("Informe uma data de pagamento válida.");
            return;
        }

        if (!Number.isFinite(valor) || valor <= 0) {
            alert("Informe um valor válido para o pagamento.");
            return;
        }

        const novoPagamento = {
            id: `pag-func-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            funcionarioId: String(funcionario.id),
            funcionarioNome: funcionario.nome,
            data,
            valor,
            status: "pendente",
            dataPagamentoRealizado: null
        };

        pagamentosFuncionarios.push(novoPagamento);

        try {
            salvarPagamentosFuncionarios();

            pagamentoFuncionarioForm.reset();

            pagamentoFuncionarioData.value = obterDataHoje();

            atualizarSelectPagamentosFuncionarios();
            atualizarPagamentosFuncionarios();

            alert("Pagamento cadastrado com sucesso!");

        } catch (erro) {
            console.error("Erro ao cadastrar pagamento:", erro);

            pagamentosFuncionarios =
                pagamentosFuncionarios.filter(item =>
                    item.id !== novoPagamento.id
                );

            alert("Não foi possível cadastrar o pagamento.");
        }
    });
}

// Atualizar lista de pagamentos
function atualizarPagamentosFuncionarios() {
    if (!pagamentosFuncionariosCards) return;

    pagamentosFuncionarios =
        carregarLista(CHAVE_PAGAMENTOS_FUNCIONARIOS);

    if (pagamentosFuncionarios.length === 0) {
        pagamentosFuncionariosCards.innerHTML = `
            <p class="mensagem-vazia">
                Nenhum pagamento cadastrado.
            </p>
        `;
        return;
    }

    const pagamentosOrdenados = [...pagamentosFuncionarios].sort((a, b) =>
        String(a.data || "").localeCompare(String(b.data || ""))
    );

    pagamentosFuncionariosCards.innerHTML =
        pagamentosOrdenados.map(pagamento => {

            const pago = pagamento.status === "pago";

            return `
                <div class="financeiro-card">

                    <div class="financeiro-card-topo">
                        <div>
                            <h3>
                                ${escaparHTML(pagamento.funcionarioNome)}
                            </h3>

                            <small style="color:#777;">
                                Data prevista:
                                ${dataFormatada(pagamento.data)}
                            </small>
                        </div>

                        <span class="status-pagamento"
                            style="color:${pago ? "#16A34A" : "#D97706"};">
                            ${pago ? "Pago" : "Pendente"}
                        </span>
                    </div>

                    <div class="financeiro-valores">

                        <div class="financeiro-valor-item">
                            <span>Valor a receber</span>
                            <strong>${moeda(pagamento.valor)}</strong>
                        </div>

                        ${pago ? `
                            <div class="financeiro-valor-item">
                                <span>Data em que foi pago</span>
                                <strong>
                                    ${dataFormatada(pagamento.dataPagamentoRealizado)}
                                </strong>
                            </div>
                        ` : ""}

                    </div>

                    <div class="form-actions">

                        ${!pago ? `
                            <button
                                type="button"
                                class="btn-primary btn-marcar-pagamento-funcionario"
                                data-id="${escaparHTML(pagamento.id)}"
                            >
                                Marcar como pago
                            </button>
                        ` : ""}

                        <button
                            type="button"
                            class="btn-excluir btn-excluir-pagamento-funcionario"
                            data-id="${escaparHTML(pagamento.id)}"
                        >
                            Excluir
                        </button>

                    </div>

                </div>
            `;
        }).join("");
}

// Marcar pagamento como pago ou excluir
if (pagamentosFuncionariosCards) {
    pagamentosFuncionariosCards.addEventListener("click", event => {

        const btnPago = event.target.closest(
            ".btn-marcar-pagamento-funcionario"
        );

        const btnExcluir = event.target.closest(
            ".btn-excluir-pagamento-funcionario"
        );

        if (btnPago) {
            const id = btnPago.dataset.id;

            const pagamento = pagamentosFuncionarios.find(item =>
                String(item.id) === String(id)
            );

            if (!pagamento || pagamento.status === "pago") return;

            const confirmar = confirm(
                `Confirmar o pagamento de ${moeda(pagamento.valor)} para ${pagamento.funcionarioNome}?`
            );

            if (!confirmar) return;

            const statusAnterior = pagamento.status;
            const dataAnterior = pagamento.dataPagamentoRealizado;

            pagamento.status = "pago";
            pagamento.dataPagamentoRealizado = obterDataHoje();

            try {
                salvarPagamentosFuncionarios();
                atualizarPagamentosFuncionarios();

                alert("Pagamento marcado como realizado!");

            } catch (erro) {
                console.error("Erro ao atualizar pagamento:", erro);
                pagamento.status = statusAnterior;
                pagamento.dataPagamentoRealizado = dataAnterior;
                alert("Não foi possível atualizar o pagamento.");
            }

            return;
        }

        if (btnExcluir) {
            const id = btnExcluir.dataset.id;

            const confirmar = confirm(
                "Deseja excluir este pagamento cadastrado?"
            );

            if (!confirmar) return;

            const listaAnterior = [...pagamentosFuncionarios];

            pagamentosFuncionarios =
                pagamentosFuncionarios.filter(item =>
                    String(item.id) !== String(id)
                );

            try {
                salvarPagamentosFuncionarios();
                atualizarPagamentosFuncionarios();

            } catch (erro) {
                console.error("Erro ao excluir pagamento:", erro);

                pagamentosFuncionarios = listaAnterior;

                alert("Não foi possível excluir o pagamento.");
            }
        }
    });
}

// Data inicial do formulário
if (pagamentoFuncionarioData && !pagamentoFuncionarioData.value) {
    pagamentoFuncionarioData.value = obterDataHoje();
}

// Atualização quando a página for aberta novamente
window.addEventListener("pageshow", () => {
    atualizarSelectPagamentosFuncionarios();

    if (pagamentosFuncionariosArea &&
        !pagamentosFuncionariosArea.hidden) {
        atualizarPagamentosFuncionarios();
    }
});

// Atualizar os pagamentos se houver alteração em outra aba
window.addEventListener("storage", evento => {
    if (evento.key !== CHAVE_PAGAMENTOS_FUNCIONARIOS &&
        evento.key !== CHAVE_FUNCIONARIOS) return;

    atualizarSelectPagamentosFuncionarios();

    if (pagamentosFuncionariosArea &&
        !pagamentosFuncionariosArea.hidden) {
        atualizarPagamentosFuncionarios();
    }
});
