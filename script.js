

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