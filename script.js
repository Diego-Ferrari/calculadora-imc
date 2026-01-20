// Projeto Calculadora IMC

/* OBJETIVO: 

1 - Impedir o envio do formulário (Para não zerar a tela).
2 - Capturar e Validar os dados (Pegar o que o user escreveu e conferir se são números válidos).
3 - Calcular o IMC (A matemática: peso / altura²).
4 - Definir a Classificação (A lógica if/else: é Magreza? Obesidade? Normal?).
5 - Exibir o Resultado na Tela (Mostrar a mensagem final para o usuário).

Exibir o Resultado na Tela (Mostrar a mensagem final para o usuário).
Notas técnicas: 
  - Vamos criar uma função de escopo para não poluir um eventual e futuro código global.
  - Optei por usar innerhtml pois os dados vêm de variáveis controladas (números e textos fixos do meu código).
*/

function meuescopo (){
//  ************* Parando o envio*********** 
    const formulario = document.querySelector('#imcformulario') // Selecionei o formulário.

    function pararenvio (evento) {                          // Criei a função de parar o envio
        evento.preventDefault();
        capturarecalcular();
        
    }

    formulario.addEventListener('submit', pararenvio);  // Adicionei um ouvinte de evento para submit.

// ************* Capturar, validar, calcular e classificar o IMC ***********
    function capturarecalcular () {
        const peso = Number(formulario.querySelector('#peso').value);
        const altura = Number(formulario.querySelector('#altura').value);
        const calculoimc = Number((peso / altura**2).toFixed(2));
        let classificacaoimc = '';

        if (!peso || !altura){
            alert("Inválido, dados incorretos");
            return;
        }


        if (calculoimc < 18.5) {
            classificacaoimc =  'Abaixo do peso';
        }
        else if (calculoimc >= 18.5  && calculoimc < 25) {
            classificacaoimc = 'Peso Normal';
        }
        else if (calculoimc >= 25  && calculoimc < 30) {
            classificacaoimc = 'Sobrepeso';
        }

        else if (calculoimc >= 30 && calculoimc < 35) {
            classificacaoimc = 'Obesidade Grau 1';
        }
        else if (calculoimc >= 35 && calculoimc < 40) {
            classificacaoimc = 'Obesidade Grau 2';
        }
        else {
            classificacaoimc = 'Obesidade Grau 3';

        }

        exibir(calculoimc, classificacaoimc);
    }
// ************* Exibindo o resultado na tela ***********
    function exibir (imc, classific) {
        const resultado = document.querySelector('#resultado');

        resultado.innerHTML = '';
        resultado.innerHTML = `<p>IMC: <strong>${imc}</strong></p> <p>Classificação: <strong>${classific}</strong></p>`;

    }


}

meuescopo()
