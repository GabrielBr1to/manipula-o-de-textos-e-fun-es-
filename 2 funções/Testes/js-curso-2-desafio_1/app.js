let hora = document.querySelector('h1');
hora.innerHTML = ('Hora do desafio!');

function botaoConsole(){
    console.log('O botao foi clicado');
}

function botaoAlerta(){
    alert('Eu amo javascript');
}

function botaoPrompt(){
    nomeCidade = prompt('insira o nome da sua cidade!');
    alert(`Estive em ${nomeCidade} e lembrei de voce!`);
}

function botaoSoma(){
    digito1 = parseInt(prompt('Insira o primeiro numero para a soma!'));
    digito2 = parseInt(prompt('Insira o segundo numero para a soma!'));
    resulado = digito1 + digito2;
    alert(`o resultado da soma é ${resulado}`);
} 