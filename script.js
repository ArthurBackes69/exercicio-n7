function iniciarPrograma() {

    let soma = 0;
    let continuar = true;

    while (continuar) {

        let numero = Number(prompt("Digite um número:"));

        soma += numero;

        let resposta = prompt("Deseja informar outro número? (s/n)");

        if (resposta.toLowerCase() !== "s") {

            continuar = false;
        }
    }

    alert("A soma total dos números informados é: " + soma);
}



function contagemRegressiva() {

    for (let i = 10; i >= 0; i--) {

        alert("Contagem: " + i);
    }

    alert("Lançamento realizado!");
}



function balancoFinanceiro() {

    let ganhoAnual = 0;
    let gastoAnual = 0;

    for (let mes = 1; mes <= 12; mes++) {

        let ganho = Number(prompt("Digite o ganho bruto do mês " + mes + ":"));

        let gasto = Number(prompt("Digite o gasto do mês " + mes + ":"));

        ganhoAnual += ganho;
        gastoAnual += gasto;
    }

    let saldo = ganhoAnual - gastoAnual;

    let resultado = "";

    if (saldo > 0) {

        resultado = "A empresa teve LUCRO.";

    } else if (saldo < 0) {

        resultado = "A empresa teve PREJUÍZO.";

    } else {

        resultado = "A empresa ficou no ZERO A ZERO.";
    }

    alert(
        "Ganho bruto anual: R$ " + ganhoAnual +
        "\nGasto anual: R$ " + gastoAnual +
        "\nSaldo financeiro anual: R$ " + saldo +
        "\n\n" + resultado
    );
}



function ordenarValores() {

    let valores = [];

    for (let i = 1; i <= 4; i++) {

        let numero = Number(prompt("Digite o valor inteiro " + i + ":"));

        valores.push(numero);
    }

    valores.sort(function(a, b) {
        return b - a;
    });

    alert("Valores em ordem decrescente: " + valores.join(", "));
}



function transformarNumero() {

    let numero = Number(prompt("Digite um número inteiro:"));

    if (numero % 2 === 0) {

        numero = numero + 1;

    } else {

        numero = numero - 1;
    }

    console.log("Valor final: " + numero);

    alert("O resultado foi mostrado no console.");
}



function verificarLetra() {

    let letra = prompt("Digite uma letra:").toLowerCase();

    if (
        letra === "a" ||
        letra === "e" ||
        letra === "i" ||
        letra === "o" ||
        letra === "u"
    ) {

        console.log("A letra digitada é uma vogal.");

    } else {

        console.log("A letra digitada é uma consoante.");
    }

    alert("O resultado foi mostrado no console.");
}



function picoleteria() {

    let codigo = prompt(
        "Digite o código do sabor:\n" +
        "a - Chocolate\n" +
        "b - Morango\n" +
        "c - Creme\n" +
        "d - Manga\n" +
        "e - Melancia\n" +
        "f - Vanilla Ice\n" +
        "g - Céu Azul\n" +
        "h - Brownie\n" +
        "i - Hawaiano"
    ).toLowerCase();

    let sabor = "";
    let preco = "";

    switch (codigo) {

        case "a":
            sabor = "Chocolate";
            preco = "R$ 1,50";
            break;

        case "b":
            sabor = "Morango";
            preco = "R$ 2,50";
            break;

        case "c":
            sabor = "Creme";
            preco = "R$ 2,50";
            break;

        case "d":
            sabor = "Manga";
            preco = "R$ 3,20";
            break;

        case "e":
            sabor = "Melancia";
            preco = "R$ 3,40";
            break;

        case "f":
            sabor = "Vanilla Ice";
            preco = "R$ 3,00";
            break;

        case "g":
            sabor = "Céu Azul";
            preco = "R$ 3,60";
            break;

        case "h":
            sabor = "Brownie";
            preco = "R$ 4,00";
            break;

        case "i":
            sabor = "Hawaiano";
            preco = "R$ 5,00";
            break;

        default:
            alert("Código inválido.");
            return;
    }

    alert("Sabor: " + sabor + "\nPreço: " + preco);
}



function operacoesVariaveis() {

    let numero1 = Number(prompt("Digite o primeiro número inteiro:"));

    let numero2 = Number(prompt("Digite o segundo número inteiro:"));

    let diferenca = numero1 - numero2;

    let soma = (numero1 * 2) + (numero2 * 3);

    let multiplicacao = numero1 * numero2;

    alert(
        "Diferença entre os números: " + diferenca +
        "\nDobro do primeiro + triplo do segundo: " + soma +
        "\nMultiplicação dos números: " + multiplicacao
    );
}



function ordenarDoisNumeros() {

    let numero1 = Number(prompt("Digite o primeiro número:"));

    let numero2 = Number(prompt("Digite o segundo número:"));

    if (numero1 > numero2) {

        console.log(numero1 + " , " + numero2);

    } else {

        console.log(numero2 + " , " + numero1);
    }

    alert("O resultado foi mostrado no console.");
}



function folhaPagamentoSimples() {

    let nome = prompt("Digite o nome do funcionário:");

    let salarioBruto = Number(prompt("Digite o salário bruto:"));

    let desconto = salarioBruto * 0.08;

    let salarioLiquido = salarioBruto - desconto;

    alert(
        "Funcionário: " + nome +
        "\nSalário bruto: R$ " + salarioBruto.toFixed(2) +
        "\nDesconto INSS: R$ " + desconto.toFixed(2) +
        "\nSalário líquido: R$ " + salarioLiquido.toFixed(2)
    );
}



function folhaPagamentoVariavel() {

    let salario = Number(prompt("Digite o salário do funcionário:"));

    let taxa = 0;

    if (salario <= 1000) {

        taxa = 8;

    } else if (salario <= 1500) {

        taxa = 8.5;

    } else {

        taxa = 9;
    }

    let desconto = salario * (taxa / 100);

    let salarioLiquido = salario - desconto;

    alert(
        "Salário informado: R$ " + salario.toFixed(2) +
        "\nTaxa aplicada: " + taxa + "%" +
        "\nValor do desconto: R$ " + desconto.toFixed(2) +
        "\nSalário líquido: R$ " + salarioLiquido.toFixed(2)
    );
}