const form = document.querySelector("form");
const currencyFrom = document.getElementById("currency-from");
const currencyTo = document.getElementById("currency-to");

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


form.addEventListener("submit", converter);

function converter(event) {
    event.preventDefault();

    let entrada = document.getElementById("value-input").value.trim();

    if (entrada === "") {
        alert("Digite um valor para converter!");
        return;
    }

    let valor = Number(entrada);

    if (Number.isNaN(valor)) {
        alert("Somente números são permitidos!");
        return;
    }

    if (valor <= 0) {
        alert("Somente números acima de zero são permitidos!");
        return;
    }

    let moedaDe = currencyFrom.value;

    let moedaPara = currencyTo.value;

    let valorConvertido = (valor * taxas[moedaDe]) / taxas[moedaPara];

    const conversionResult = document.getElementById("conversion-result");

    let valorFormatado = formatarValor(valor, moedaDe);
    let resultadoFormatado = formatarValor(valorConvertido, moedaPara);

    conversionResult.innerHTML = `<p class = "result-title">RESULTADO DA CONVERSÃO </p>
        <p class="result-value">${resultadoFormatado}</p>
        <p class="result-description">${valorFormatado} (${moedaDe}) equivale a ${resultadoFormatado} (${moedaPara}).</p>`;

    console.log(formatarValor(valorConvertido, moedaPara));
    console.log(formatarValor(valor, moedaDe));
    console.log(moedaDe);
    console.log(moedaPara);
}



currencyFrom.addEventListener("change", () => atualizarIcone(currencyFrom.value, "currency-icon-from", "currency-name-from"));
currencyTo.addEventListener("change", () => atualizarIcone(currencyTo.value, "currency-icon-to", "currency-name-to"));

function atualizarIcone(moeda, iconId, currencyNameId) {
    let icon = document.getElementById(iconId);
    icon.src = `./assets/${moeda}.webp`;
    icon.alt = `${moeda} icon`;
    let currencyName = document.getElementById(currencyNameId);
    currencyName.textContent = `${nomesMoedas[moeda]} (${moeda})`;
}

atualizarIcone(currencyFrom.value, "currency-icon-from", "currency-name-from");
atualizarIcone(currencyTo.value, "currency-icon-to", "currency-name-to");