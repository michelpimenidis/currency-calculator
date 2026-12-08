const form = document.querySelector("form");
const currencyFrom = document.getElementById("currency-from");
const currencyTo = document.getElementById("currency-to");
const conversionResult = document.getElementById("conversion-result");
const entrada = document.getElementById("value-input");
const errorMessage = document.getElementById("error-message");

const taxas = {
    BRL: 1,
    USD: 5,
    EUR: 5.5,
    CAD: 3.8,
    GBP: 6.5
};

const nomesMoedas = {
    BRL: "Real Brasileiro",
    USD: "Dólar Americano",
    EUR: "Euro",
    CAD: "Dólar Canadense",
    GBP: "Libra Esterlina"
};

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

form.addEventListener("submit", processarConversao);

function processarConversao(event) {
    event.preventDefault();

    conversionResult.innerHTML = "";

    const valorDigitado = entrada.value.trim();
    const erro = validarEntrada(valorDigitado);

    if (erro !== null) {
        errorMessage.textContent = erro;
        return;
    }

    errorMessage.textContent = "";
    converter(Number(valorDigitado));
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

function converter(valor) {

    const moedaDe = currencyFrom.value;

    const moedaPara = currencyTo.value;

    const valorConvertido = (valor * taxas[moedaDe]) / taxas[moedaPara];

    const valorFormatado = formatarValor(valor, moedaDe);
    const resultadoFormatado = formatarValor(valorConvertido, moedaPara);

    conversionResult.innerHTML = `<p class = "result-title">RESULTADO DA CONVERSÃO </p>
        <p class="result-value">${resultadoFormatado}</p>
        <p class="result-description">${valorFormatado} (${moedaDe}) equivale a ${resultadoFormatado} (${moedaPara}).</p>`;

}

entrada.addEventListener("input", limparResultado);

currencyFrom.addEventListener("change", () => atualizarIcone(currencyFrom.value, "currency-icon-from", "currency-name-from"));
currencyTo.addEventListener("change", () => atualizarIcone(currencyTo.value, "currency-icon-to", "currency-name-to"));

function atualizarIcone(moeda, iconId, currencyNameId) {
    limparResultado();
    const icon = document.getElementById(iconId);
    icon.src = `./assets/${moeda}.webp`;
    icon.alt = `${moeda} icon`;
    const currencyName = document.getElementById(currencyNameId);
    currencyName.textContent = `${nomesMoedas[moeda]} (${moeda})`;
}

atualizarIcone(currencyFrom.value, "currency-icon-from", "currency-name-from");
atualizarIcone(currencyTo.value, "currency-icon-to", "currency-name-to");