let quantidade;
let de;
let ate;
let sorteados = []
let numero;


function sortear(){
    quantidade = parseInt(document.getElementById('quantidade').value);
    de = parseInt(document.getElementById('de').value);
    ate = parseInt(document.getElementById('ate').value);

    sorteados = []
    numero;

    if (de >= ate){
        alert(`Atenção! O número inicial(${de}) é maior do que o número final (${ate}), insira um número válido!`)
        return;
    }

    for (let i = 0; i < quantidade; i++){
        numero = obterNumeroAleatorio(de, ate);

        if(quantidade > (ate - de)){
            alert(`Quantidade(${quantidade}) de números para sorteio ultrapassa o intervalo de ${de} e ${ate})`);
            return;
        }

        while (sorteados.includes(numero)){
            numero = obterNumeroAleatorio(de, ate);
        }

        sorteados.push(numero);
    }

    let resultado = document.getElementById('resultado');
    let temosResultado = sorteados.length == 0 ? "nenhum até agora" : sorteados;
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${temosResultado}</label>`

    alterarStatusBotao();
}

function obterNumeroAleatorio(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarStatusBotao(){
    let btn_reiniciar = document.getElementById('btn-reiniciar');
    if (btn_reiniciar.classList.contains('container__botao-desabilitado')){
        btn_reiniciar.classList.remove('container__botao-desabilitado')
        btn_reiniciar.classList.add('container__botao')
    } else {
        btn_reiniciar.classList.remove('container__botao')
        btn_reiniciar.classList.add('container__botao-desabilitado')
    }
}

function reiniciar(){
    sorteados = [];
    quantidade.value = '';
    de.value = '';
    ate.value = '';
    alterarStatusBotao();
    resultado = document.getElementById('resultado').innerHTML = `<label class="texto__paragrafo">Números sorteados: nenhum até agora</label>`
}