const form = document.querySelector("form");
const currencyFrom = document.getElementById("currency-from");
const currencyTo = document.getElementById("currency-to");
const conversionResult = document.getElementById("conversion-result");
const entrada = document.getElementById("value-input");
const errorMessage = document.getElementById("error-message");
let taxasAtualizadas = null;

const nomesMoedas = {
        BRL: "Real Brasileiro",
        USD: "Dólar Americano",
        EUR: "Euro",
        CAD: "Dólar Canadense",
        GBP: "Libra Esterlina"
    };

async function buscarTaxas() {
            const resposta = await fetch(
            "https://api.frankfurter.dev/v1/latest?base=BRL"
        );
    
        if (!resposta.ok) {
            throw new Error("Erro ao recuperar as taxas.");
        }

        const dados = await resposta.json();

        taxasAtualizadas = {
            BRL: 1,
            USD: dados.rates.USD,
            EUR: dados.rates.EUR,
            CAD: dados.rates.CAD,
            GBP: dados.rates.GBP
        };

        return taxasAtualizadas;
}

function formatarValor(valorConvertido, moedaPara) {
        return new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: moedaPara
        }).format(valorConvertido);
}

function limparResultado() {
        conversionResult.innerHTML = "";
        errorMessage.textContent = "";
}
function processarConversao(event) {
        event.preventDefault();

        conversionResult.innerHTML = "";

        if (taxasAtualizadas === null) {
        errorMessage.textContent = "Aguarde o carregamento das cotações.";
        return;
    }

        const valorDigitado = entrada.value.trim();
        const erro = validarEntrada(valorDigitado);

        if (erro !== null) {
            errorMessage.textContent = erro;
            return;
        }

        errorMessage.textContent = "";

        converter(Number(valorDigitado), taxasAtualizadas);
}

function validarEntrada(valorDigitado) {
    if (valorDigitado === "") {
        return "Por favor, insira um valor.";
    }

    const valor = Number(valorDigitado);

    if (Number.isNaN(valor)) {
        return "Valor inválido!";
    }

    if (!Number.isFinite(valor)) {
        return "O valor informado é muito grande.";
    }

    if (valor <= 0) {
        return "O valor deve ser maior que zero.";
    }

    return null;
}

function converter(valor, taxasAtualizadas) {
    const moedaDe = currencyFrom.value;
    const moedaPara = currencyTo.value;

    const valorConvertido =
        (valor / taxasAtualizadas[moedaDe]) *
        taxasAtualizadas[moedaPara];

    const valorFormatado = formatarValor(valor, moedaDe);
    const resultadoFormatado = formatarValor(valorConvertido, moedaPara);

    conversionResult.innerHTML = `<p class="result-title">RESULTADO DA CONVERSÃO</p>
        <p class="result-value">${resultadoFormatado}</p>
        <p class="result-description">${valorFormatado} (${moedaDe}) equivale a ${resultadoFormatado} (${moedaPara}).</p>`;
}

function atualizarIcone(moeda, iconId, currencyNameId) {
    limparResultado();
    const icon = document.getElementById(iconId);
    icon.src = `./assets/${moeda}.webp`;
    icon.alt = `${moeda} icon`;
    const currencyName = document.getElementById(currencyNameId);
    currencyName.textContent = `${nomesMoedas[moeda]} (${moeda})`;
}

document.addEventListener("DOMContentLoaded", async () => {
    try {
        taxasAtualizadas = await buscarTaxas();
       
    } catch (erro) {
        console.error("Erro ao carregar as cotações:", erro);
        errorMessage.textContent =
            "Não foi possível carregar as cotações.";
    }
});

entrada.addEventListener("input", limparResultado);

form.addEventListener("submit", processarConversao);

currencyFrom.addEventListener("change", () => atualizarIcone(currencyFrom.value, "currency-icon-from", "currency-name-from"));
currencyTo.addEventListener("change", () => atualizarIcone(currencyTo.value, "currency-icon-to", "currency-name-to"));


atualizarIcone(currencyFrom.value, "currency-icon-from", "currency-name-from");
atualizarIcone(currencyTo.value, "currency-icon-to", "currency-name-to");

