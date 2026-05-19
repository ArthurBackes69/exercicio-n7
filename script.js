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

    alert("O valor final foi mostrado no console.");
}