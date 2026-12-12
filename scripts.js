   let fogueiraDesbloqueada = localStorage.getItem("fogueiraDesbloqueada") === "true";
   let simboloSacrificado = localStorage.getItem("simboloSacrificado");
   let bruxaDesbloqueada = localStorage.getItem("bruxaDesbloqueada") === "true";
   let desbloqueouBruxaAgora = false;
   let desbloqueouVisaoAgora = false;
   let filaNotificacoes = [];

const listaColecao = document.querySelector("#lista-colecao");
const contadorColecao = document.querySelector("#contador-colecao");

// Cadastro das cartas desbloqueáveis
const cartasColecionaveis = [
    {
        nome: "Fogueira",
        imagem: "imagens/fogueira.png",
        desbloqueada: fogueiraDesbloqueada
    },
    {
        nome: "Bruxa",
        imagem: "imagens/bruxa.png",
        desbloqueada: bruxaDesbloqueada
    }
];

function atualizarColecao() {
    listaColecao.innerHTML = "";

    let quantidadeDesbloqueada = 0;

    cartasColecionaveis.forEach(carta => {
        const elemento = document.createElement("div");
        elemento.classList.add("carta-colecao");

        const imagem = document.createElement("img");

       if (carta.desbloqueada) {
    imagem.src = carta.imagem;
    elemento.classList.add("desbloqueada");
    quantidadeDesbloqueada++;
} else {
    imagem.src = "imagens/visao_vazia.png";
    elemento.classList.add("bloqueada");
}

        imagem.alt = carta.nome;
        elemento.appendChild(imagem);
        listaColecao.appendChild(elemento);
    });

    contadorColecao.textContent =
        `${quantidadeDesbloqueada}/${cartasColecionaveis.length}`;
}

atualizarColecao();

   

   let cartas = document.querySelectorAll(".card");
const simbolos = [
    "guerra", "guerra",
    "luxuria", "luxuria",
    "riqueza", "riqueza",
    "morte", "morte",
    "natureza", "natureza",
    "sabedoria", "sabedoria"
];
     const efeitosCartas = {
    bruxa: {
        desbloqueada: bruxaDesbloqueada,
        efeitos: ["adicao", "erroDuplo"],
        quantidade: 2
    },

    fogueira: {
        efeitos: ["substituicao"]
    }
};


Object.entries(efeitosCartas).forEach(([nomeCarta, dados]) => {
    if (!dados.efeitos.includes("adicao")) return;
    if (!dados.desbloqueada) return;

    const quantidade = dados.quantidade || 2;

    for (let i = 0; i < quantidade; i++) {
        simbolos.push(nomeCarta);
    }

    const tabuleiro = document.querySelector("#game-board");

    for (let i = 0; i < quantidade; i++) {
        const novaCarta = document.createElement("div");
        novaCarta.classList.add("card");
        tabuleiro.appendChild(novaCarta);
    }
});

cartas = document.querySelectorAll(".card");


if (simboloSacrificado) {
    const posicao = simbolos.indexOf(simboloSacrificado);
    if (posicao !== -1) {
        simbolos[posicao] = "fogueira";
        simbolos[posicao + 1] = "fogueira";
    }
}
 
    let indice = 0;
    let primeiraCarta = null;
    let segundaCarta = null;
    let bloqueio = false;
    let paresEncontrados = 0;
    let erros = 0;
    let bonusFogueira = 0;
    let nivel = Number(localStorage.getItem("nivel")) || 0;
const finalVitoria = document.querySelector("#final-vitoria");

if (localStorage.getItem("vitoriaFinal") === "true") {
    finalVitoria.style.display = "flex";
}
document.querySelector("#continuar-vitoria").addEventListener("click", () => {
    localStorage.removeItem("vitoriaFinal");
    location.reload();
});

    let visaoDesbloqueada = localStorage.getItem("visaoDesbloqueada") === "true";
    const textoMissao = document.querySelector("#texto-missao");

function atualizarMissao() {
    if (visaoDesbloqueada) {
        textoMissao.textContent =
            "USE O PODER DA VISÃO PARA SUBIR DE NÍVEL ATÉ A FOGUEIRA";
    } else if (bruxaDesbloqueada) {
        textoMissao.textContent =
            "LEVE A BRUXA ATÉ A FOGUEIRA";
    } else {
        textoMissao.textContent = "LEVE A BRUXA ATÉ A FOGUEIRA";
    }
}

atualizarMissao();
    let usosVisao = 1;
    let visaoAtiva = false;

const somVirar = new Audio("sons/Virar.mp3");
const somGuardar = new Audio("sons/guardar.mp3");
const somQuebrou = new Audio("sons/quebrou.mp3");
const somDiscernimento = new Audio("sons/ganhou.mp3");
    const contadorErros = document.querySelector("#erros");
    const contador = document.querySelector("#contador");
    const botaoReiniciar = document.querySelector("#reiniciar");
    const progresso = document.querySelector("#progresso");
    const valorNivel = document.querySelector("#valor-nivel");
    const orbeNivel = document.querySelector("#orbe-nivel");
    const botaoVisao = document.querySelector("#visao");
botaoVisao.querySelector("img").src = visaoDesbloqueada
    ? "imagens/visao_1.png"
    : "imagens/visao_vazia.png";

    
    const notificacaoNivel = document.querySelector("#notificacao-nivel");
const molduraNivel = document.querySelector("#moldura-nivel");
const cartaDesbloqueada = document.querySelector("#carta-desbloqueada");
const efeitoDesbloqueio = document.querySelector("#efeito-desbloqueio");
const fecharNotificacao = document.querySelector("#fechar-notificacao");

fecharNotificacao.addEventListener("click", () => {

    if (filaNotificacoes.length > 0) {
        const notificacao = filaNotificacoes.shift();

        molduraNivel.src = "imagens/moldura-amaldicoado.png";
        cartaDesbloqueada.src = notificacao.imagem;

        if (notificacao.html) {
            efeitoDesbloqueio.innerHTML = notificacao.texto;
        } else {
            efeitoDesbloqueio.textContent = notificacao.texto;
        }

    } else {
        notificacaoNivel.style.display = "none";
        location.reload();
    }

});
    
    
    
    
    function atualizarBarra() {
        valorNivel.textContent = nivel;
        orbeNivel.classList.toggle("positivo", nivel > 0);
orbeNivel.classList.toggle("negativo", nivel < 0);
     
    const porcentagem = Math.min(Math.abs(nivel) * 3.5, 35);




    progresso.style.height = porcentagem + "%";

    if (nivel >= 0) {
        progresso.style.background = "linear-gradient(to right, #6b5424, #d6b65c, #6b5424)";
        progresso.style.boxShadow = "0 0 12px rgba(214, 182, 92, 0.7)";
        progresso.style.bottom = "47.5%";
        progresso.style.top = "auto";
    } else {
        progresso.style.background = "linear-gradient(to right, #5c1111, #c03939, #5c1111)";
        progresso.style.boxShadow = "0 0 12px rgba(192, 57, 57, 0.7)";
        progresso.style.top = "52.5%";
        progresso.style.bottom = "auto";
    }
}
    atualizarBarra();

    botaoVisao.addEventListener("click", () => {
       if (!visaoDesbloqueada || usosVisao <= 0 || visaoAtiva) return;

    visaoAtiva = true;
    usosVisao--;

    cartas.forEach((carta) => {
        if (carta.querySelector("img")) return;

        const imagem = document.createElement("img");
        imagem.src = `imagens/${carta.dataset.simbolo}.png`;
        imagem.classList.add("visao-preview");

        carta.appendChild(imagem);
    });

    botaoVisao.querySelector("img").src = "imagens/visao_vazia.png";

    setTimeout(() => {
        document.querySelectorAll(".visao-preview").forEach((imagem) => {
            imagem.remove();
        });

        visaoAtiva = false;
    }, 2000);
});

    simbolos.sort(() => Math.random() - 0.5);
    cartas.forEach((carta) => {
    carta.dataset.simbolo = simbolos[indice];
    carta.textContent = "";
    indice++;
});


cartas.forEach((carta) => {
    carta.addEventListener("click", virarCarta);
});



function virarCarta() {
    if (bloqueio) return;

    if (this === primeiraCarta) return;

    this.innerHTML = `<img src="imagens/${this.dataset.simbolo}.png">`;
somVirar.currentTime = 0;
somVirar.play();
    if (primeiraCarta === null) {
        primeiraCarta = this;
    } else {
        segundaCarta = this;
        bloqueio = true;

        if (primeiraCarta.dataset.simbolo === segundaCarta.dataset.simbolo) {
somDiscernimento.currentTime = 0;
somDiscernimento.play();
            paresEncontrados++;
            if (primeiraCarta.dataset.simbolo === "fogueira") {
            bonusFogueira += 1;
}
            contador.querySelector("span").textContent = paresEncontrados + bonusFogueira;

            if (paresEncontrados === simbolos.length / 2) {
                 nivel += paresEncontrados + bonusFogueira - erros;
                 localStorage.setItem("nivel", nivel);
    if (nivel <= -12 && !visaoDesbloqueada) {
    visaoDesbloqueada = true;
    localStorage.setItem("visaoDesbloqueada", "true");
    atualizarMissao();

    desbloqueouVisaoAgora = true;

    molduraNivel.src = "imagens/moldura-amaldicoado.png";
    cartaDesbloqueada.src = "imagens/visao_1.png";

    efeitoDesbloqueio.textContent =
        "Visão desbloqueada! A lanterna despertou e agora você pode enxergar o oculto.";

    notificacaoNivel.style.display = "flex";
}
               if (nivel <= -10 && !bruxaDesbloqueada) {
    bruxaDesbloqueada = true;
    localStorage.setItem("bruxaDesbloqueada", "true");
    atualizarMissao();

    cartasColecionaveis.find(carta => carta.nome === "Bruxa").desbloqueada = true;
    atualizarColecao();

    desbloqueouBruxaAgora = true;

    filaNotificacoes.unshift({
        imagem: "imagens/bruxa.png",
        texto: "Loucura ++ (ao errar você recebe +2 de loucura)<br>Adição ++ (aumenta o número de cartas no campo)",
        html: true
    });
}
                 if (nivel >= 10 && !fogueiraDesbloqueada) {
    fogueiraDesbloqueada = true;
    localStorage.setItem("fogueiraDesbloqueada", "true");
    cartasColecionaveis.find(carta => carta.nome === "Fogueira").desbloqueada = true;
atualizarColecao();
   molduraNivel.src = "imagens/moldura-amaldicoado.png";
cartaDesbloqueada.src = "imagens/fogueira.png";
efeitoDesbloqueio.innerHTML =
    "Substituição (substitui qualquer carta no campo)<br>" +
    "Discernimento ++ (ao acertar você recebe +2 de discernimento)";

notificacaoNivel.style.display = "flex";

[...new Set(simbolos)].forEach((simbolo) => {
    if (simbolo === "fogueira") return;
    if (document.querySelector(`[data-opcao="${simbolo}"]`)) return;

    const opcao = document.createElement("button");
    opcao.dataset.opcao = simbolo;
    opcao.textContent = simbolo;

    opcao.addEventListener("click", () => {
        
simboloSacrificado = simbolo;
localStorage.setItem("simboloSacrificado", simbolo);

if (simbolo === "bruxa") {
    localStorage.setItem("vitoriaFinal", "true");
} else {
    localStorage.removeItem("vitoriaFinal");
}

location.reload();

    });

    opcoesFogueira.appendChild(opcao);
});
}
                atualizarBarra();
    alert("Você é DEUS GAMER");
if ((!fogueiraDesbloqueada || simboloSacrificado) && !desbloqueouBruxaAgora && !desbloqueouVisaoAgora) {
    if (filaNotificacoes.length > 0) {
    const notificacao = filaNotificacoes.shift();

    molduraNivel.src = "imagens/moldura-amaldicoado.png";
    cartaDesbloqueada.src = notificacao.imagem;

    if (notificacao.html) {
        efeitoDesbloqueio.innerHTML = notificacao.texto;
    } else {
        efeitoDesbloqueio.textContent = notificacao.texto;
    }

    notificacaoNivel.style.display = "flex";
}
    setTimeout(() => {
        location.reload();
    }, 300);
}

}

            primeiraCarta.removeEventListener("click", virarCarta);
            segundaCarta.removeEventListener("click", virarCarta);
            
            primeiraCarta = null;
            segundaCarta = null;
            bloqueio = false;
        } else {
            const efeitoErroDuplo =
    primeiraCarta.dataset.simbolo === "bruxa" ||
    segundaCarta.dataset.simbolo === "bruxa";

erros += efeitoErroDuplo ? 2 : 1;
contadorErros.textContent = erros;
somQuebrou.currentTime = 0;
somQuebrou.play();
            setTimeout(() => {
somGuardar.currentTime = 0;
somGuardar.play();
                primeiraCarta.textContent = "";
                segundaCarta.textContent = "";

                primeiraCarta = null;
                segundaCarta = null;
                bloqueio = false;
            }, 1500);
        }
    }
}
    const escolhaFogueira = document.querySelector("#escolha-fogueira");
    const opcoesFogueira = document.querySelector("#opcoes-fogueira");
    if (fogueiraDesbloqueada && !simboloSacrificado) {
    escolhaFogueira.style.display = "block";

    [...new Set(simbolos)].forEach((simbolo) => {
        const opcao = document.createElement("button");
opcao.dataset.opcao = simbolo;

const imagem = document.createElement("img");
imagem.src = `imagens/${simbolo}.png`;
imagem.alt = simbolo;

opcao.appendChild(imagem);

        opcao.addEventListener("click", () => {
    simboloSacrificado = simbolo;
    localStorage.setItem("simboloSacrificado", simbolo);

    if (simbolo === "bruxa") {
        localStorage.setItem("vitoriaFinal", "true");
    } else {
        localStorage.removeItem("vitoriaFinal");
    }

    location.reload();
});opcoesFogueira.appendChild(opcao);
    });
}

botaoReiniciar.addEventListener("click", () => {
    localStorage.removeItem("visaoDesbloqueada");
    localStorage.removeItem("nivel");
    localStorage.removeItem("fogueiraDesbloqueada");
    localStorage.removeItem("simboloSacrificado");
    localStorage.removeItem("bruxaDesbloqueada");
    localStorage.removeItem("vitoriaFinal");
    location.reload();
});
alert("Eles estão de olho em você");