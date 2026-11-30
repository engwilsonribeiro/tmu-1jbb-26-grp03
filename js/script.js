
// MENU E NAVEGAÇÃO

const paginas = document.querySelectorAll(".pagina");
const links = document.querySelectorAll("nav a");
const menu = document.getElementById("menu");
const menuToggle = document.getElementById("menuToggle");

function mostrarPagina(id) {

    const paginaSelecionada = document.getElementById(id);

    if (!paginaSelecionada) return;

    paginas.forEach(pagina => {
        pagina.classList.remove("ativa");
    });

    paginaSelecionada.classList.add("ativa");

    links.forEach(link => {
        link.classList.toggle(
            "selecionado",
            link.getAttribute("href") === "#" + id
        );
    });

    menu.classList.remove("aberto");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

mostrarPagina("inicio");

// CLIQUE NO MENU

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const id = this.getAttribute("href").substring(1);

        if (document.getElementById(id)?.classList.contains("pagina")) {

            event.preventDefault();

            mostrarPagina(id);
        }
    });

});

// MENU PARA CELULAR

menuToggle.addEventListener("click", () => {

    menu.classList.toggle("aberto");

});


// DETALHES DOS VEÍCULOS

const carros = {

    a1: {
        nome: "ATRION A1",
        midias: [
            "images/atrion_A1.MP4",
            "images/atrion_A1-2.mp4",
            "images/atrion_A1-3.mp4",
            "images/atrion a1.png",
            "images/22db7716-9ed6-4065-a2fe-334532e17e14.png"
        ],
        descricao: "Sedã elétrico com design sofisticado, conforto e tecnologia.",
        preco: "R$ 650.900*",
        motor: "Elétrica",
        potencia: "500 cv",
        tecnologia: "Conectividade inteligente"
    },

    a3: {
        nome: "ATRION A3",
        midias: [
            "images/atrion_br.jpeg",
            "images/atrion_br_frente.jpeg",
            "images/atrion_br_lateral.jpeg",
            "images/atrion_br_costas.jpeg"
        ],
        descricao: "Sedã elétrico ATRION A3.",
        preco: "R$ 440.000*",
        motor: "Elétrica",
        potencia: "450 cv",
        tecnologia: "Conectividade inteligente"
    },

    s9: {
        nome: "ATRION S9",
        midias: [
            "images/atrion s9.png",
            "images/atrion_s9_frente.png",
            "images/atrion_s9_traseira.png"
        ],
        descricao: "Cupê esportivo com linhas aerodinâmicas e personalidade.",
        preco: "R$ 550.900*",
        motor: "Combustão",
        potencia: "450 cv",
        tecnologia: "Cockpit tecnológico"
    },

    s10: {
        nome: "ATRION S10",
        midias: [
            "images/atrion_preto_fr.jpeg",
            "images/atrion_preto_lt.jpeg",
            "images/atrion_preto_intr.jpeg",
            "images/atrion_preto_cst.jpeg"
        ],
        descricao: "Cupê esportivo com linhas aerodinâmicas e personalidade.",
        preco: "R$ 890.900*",
        motor: "Híbrido",
        potencia: "300 cv",
        tecnologia: "Cockpit tecnológico"
    },

    x: {
        nome: "ATRION X",
        midias: [
            "images/atrion_cinza.jpeg",
            "images/atrion_cinza_lt.jpeg",
            "images/atrion_cinza_lateral.jpeg",
            "images/atrion_cinza_intr.jpeg",
            "images/atrion_cinza_costa.jpeg"
        ],
        descricao: "Hatchback elétrico conceito com 500 cv e tecnologia inteligente.",
        preco: "R$ 970.900*",
        motor: "Elétrica",
        potencia: "500 cv",
        tecnologia: "Cockpit digital e conectividade inteligente"
    },

    xs: {
        nome: "ATRION XS",
        midias: [
            "images/atrion lateral.png",
            "images/atrion traseira.png",
            "images/atrion interior.png",
            "images/atrion_cmg.png"
        ],
        descricao: "Hatchback elétrico conceito que representa o próximo capítulo da ATRION.",
        preco: "R$ 440.900*",
        motor: "100% elétrica",
        potencia: "320 cv",
        tecnologia: "Cockpit digital e conectividade inteligente"
    }

};

const modal = document.getElementById("modalCarro");

const modeloSelecionado = document.getElementById("modeloSelecionado");
const imagemModal = document.getElementById("imagemModal");
const videoModal = document.getElementById("videoModal");
const indicadorCarrossel = document.getElementById("indicadorCarrossel");
const miniaturasModal = document.getElementById("miniaturasModal");
let midiasModeloAtual = [];
let indiceMidiaAtual = 0;

function mostrarMidia(indice) {
    indiceMidiaAtual = (indice + midiasModeloAtual.length) % midiasModeloAtual.length;
    const midia = midiasModeloAtual[indiceMidiaAtual];
    const nomeModelo = document.getElementById("nomeModal").textContent;
    const ehVideo = /\.mp4$/i.test(midia);

    videoModal.pause();
    imagemModal.hidden = ehVideo;
    videoModal.hidden = !ehVideo;

    if (ehVideo) {
        videoModal.src = midia;
        videoModal.setAttribute(
            "aria-label",
            `Vídeo ${indiceMidiaAtual + 1} de ${nomeModelo}`
        );
        videoModal.load();
    } else {
        videoModal.removeAttribute("src");
        videoModal.load();
        imagemModal.src = midia;
        imagemModal.alt = `${nomeModelo} - Foto ${indiceMidiaAtual + 1}`;
    }

    indicadorCarrossel.textContent =
        `${indiceMidiaAtual + 1} / ${midiasModeloAtual.length}`;

    miniaturasModal.querySelectorAll(".miniatura-modal").forEach((miniatura, index) => {
        const selecionada = index === indiceMidiaAtual;
        miniatura.classList.toggle("ativa", selecionada);
        miniatura.setAttribute("aria-pressed", String(selecionada));
    });
}

function criarMiniaturas() {
    while (miniaturasModal.firstChild) {
        miniaturasModal.removeChild(miniaturasModal.firstChild);
    }

    midiasModeloAtual.forEach((midia, index) => {
        const miniatura = document.createElement("button");
        const ehVideo = /\.mp4$/i.test(midia);
        const preview = document.createElement(ehVideo ? "video" : "img");

        miniatura.type = "button";
        miniatura.className = "miniatura-modal";
        if (ehVideo) {
            miniatura.classList.add("video");
            preview.muted = true;
            preview.preload = "metadata";
            preview.playsInline = true;
        } else {
            preview.alt = "";
        }
        miniatura.setAttribute(
            "aria-label",
            `Selecionar ${ehVideo ? "vídeo" : "foto"} ${index + 1} do ${document.getElementById("nomeModal").textContent}`
        );
        miniatura.setAttribute("aria-pressed", "false");

        preview.src = midia;
        miniatura.appendChild(preview);
        miniatura.addEventListener("click", () => mostrarMidia(index));
        miniaturasModal.appendChild(miniatura);
    });
}

// ABRIR MODAL

document.querySelectorAll(".card-carro[data-modelo]").forEach(card => {

    card.querySelector(".abrir-carro").addEventListener("click", () => {

        const modelo = carros[card.dataset.modelo];

        document.getElementById("nomeModal").textContent = modelo.nome;

        midiasModeloAtual = modelo.midias;
        criarMiniaturas();
        mostrarMidia(0);

        document.getElementById("descricaoModal").textContent =
            modelo.descricao;

        document.getElementById("precoModal").textContent =
            modelo.preco;

        document.getElementById("motorModal").textContent =
            modelo.motor;

        document.getElementById("potenciaModal").textContent =
            modelo.potencia;

        document.getElementById("tecnologiaModal").textContent =
            modelo.tecnologia;

        modeloSelecionado.value = modelo.nome;

        modal.classList.add("aberto");

    });

});

document.getElementById("fotoAnterior").addEventListener("click", () => {
    mostrarMidia(indiceMidiaAtual - 1);
});

document.getElementById("fotoProxima").addEventListener("click", () => {
    mostrarMidia(indiceMidiaAtual + 1);
});


// FECHAR MODAL

function fecharModal() {

    videoModal.pause();
    modal.classList.remove("aberto");

}

document.querySelectorAll("[data-fechar]").forEach(botao => {

    botao.addEventListener("click", fecharModal);

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        fecharModal();
    }

});


// BOTÃO DE TEST DRIVE NO MODAL

document.getElementById("botaoModal").addEventListener("click", () => {

    fecharModal();

    mostrarPagina("test-drive");

});


// FORMULÁRIO TEST DRIVE

document.getElementById("formTestDrive").addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("mensagemTestDrive").textContent =
        "Solicitação demonstrativa validada! Obrigado pelo interesse na ATRION.";

    this.reset();

});


// FORMULÁRIO DE CONTATO

document.getElementById("formContato").addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("mensagemContato").textContent =
        "Mensagem demonstrativa validada! Obrigado por entrar em contato.";

    this.reset();

});
