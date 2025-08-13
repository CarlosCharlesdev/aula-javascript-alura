let listaNumeroSorteado = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


function exibirTexto(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

exibirTexto('h1', 'jogo numero secreto');
exibirTexto('p', 'Escolha numero entre 1 e 10');

function mensagemInicial() {
    exibirTexto('h1', 'jogo numero secreto');
    exibirTexto('p', 'Escolha numero entre 1 e 10');
}

mensagemInicial();

//Função/Metodo
function verificarChute(){
    //Pega o valor dentro do input
    let chute = document.querySelector('input').value;

    if(chute == numeroSecreto){
        exibirTexto('h1', 'Acertou');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você Descobriu numero secreto! com ${tentativas} ${palavraTentativa}` ;
        exibirTexto('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if(chute > numeroSecreto){
            exibirTexto('p', 'Numero secreto e menor');
        } else{
            exibirTexto('p', 'numero e maior');
        }
        tentativas++;
        limparCampo();
    }
}
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeEleemntosLista = listaNumeroSorteado.length;

    if(quantidadeEleemntosLista == numeroLimite){
        listaNumeroSorteado = [];
    }

    //Includes, verifica se esta na lista
    if(listaNumeroSorteado.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    } else {
        // Adiciona item ao final da lista em JS
        listaNumeroSorteado.push(numeroEscolhido);
        console.log(listaNumeroSorteado)
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto =  gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}

