/*
|--------------------------------------------------------------------------
| CONFIGURAÇÕES DO PROJETO
|--------------------------------------------------------------------------
| Altere somente estas duas informações para configurar os contatos.
*/

const EMAIL_DESTINO = "vetor.rj@vetorprojetos.com.br";
const WHATSAPP_NUMERO = "552125321496";

/*
|--------------------------------------------------------------------------
| MENU MOBILE
|--------------------------------------------------------------------------
*/

const botaoMenu = document.getElementById("botaoMenu");
const menuMobile = document.getElementById("menuMobile");

function fecharMenuMobile() {
    if (!botaoMenu || !menuMobile) {
        return;
    }

    botaoMenu.classList.remove("aberto");
    menuMobile.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
    document.body.classList.remove("menu-aberto");
}

if (botaoMenu && menuMobile) {
    botaoMenu.addEventListener("click", function () {
        const menuEstaAberto = menuMobile.classList.toggle("aberto");

        botaoMenu.classList.toggle("aberto", menuEstaAberto);
        botaoMenu.setAttribute("aria-expanded", String(menuEstaAberto));
        botaoMenu.setAttribute(
            "aria-label",
            menuEstaAberto ? "Fechar menu" : "Abrir menu"
        );

        document.body.classList.toggle("menu-aberto", menuEstaAberto);
    });

    menuMobile.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", fecharMenuMobile);
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 760) {
            fecharMenuMobile();
        }
    });
}

/*
|--------------------------------------------------------------------------
| WHATSAPP
|--------------------------------------------------------------------------
| Todos os botões com [data-whatsapp] serão direcionados para o WhatsApp.
|--------------------------------------------------------------------------
*/

document.querySelectorAll("[data-whatsapp]").forEach(function (botao) {
    botao.addEventListener("click", function (event) {
        event.preventDefault();

        const mensagem = encodeURIComponent(
            "Olá! Gostaria de falar com um engenheiro da Vetor sobre um projeto."
        );

        const url = "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + mensagem;

        window.open(url, "_blank", "noopener,noreferrer");
    });
});

/*
|--------------------------------------------------------------------------
| FORMULÁRIO
|--------------------------------------------------------------------------
| O formulário abre o aplicativo de e-mail do usuário com os dados
| preenchidos. Não é necessário backend para esta opção.
|--------------------------------------------------------------------------
*/


const formulario = document.getElementById("formularioContato");

if (formulario) {
    formulario.addEventListener("submit", function (event) {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const tipoServico = document.getElementById("tipoServico").value;
        const mensagem = document.getElementById("mensagem").value.trim();

        const assunto = encodeURIComponent(
            "Solicitação de orçamento - " + tipoServico
        );

        const corpo = encodeURIComponent(
            "Olá, Vetor!\n\n" +
            "Recebemos uma nova solicitação pelo site.\n\n" +
            "Nome: " + nome + "\n" +
            "E-mail: " + email + "\n" +
            "Telefone / WhatsApp: " + telefone + "\n" +
            "Serviço de interesse: " + tipoServico + "\n\n" +
            "Mensagem:\n" +
            (mensagem || "Não informado.") +
            "\n\n" +
            "Enviado pelo site da Vetor."
        );

        const urlGmail =
            "https://mail.google.com/mail/?view=cm&fs=1" +
            "&to=" + EMAIL_DESTINO +
            "&su=" + assunto +
            "&body=" + corpo;

        window.open(urlGmail, "_blank");
    });
}
/*
|--------------------------------------------------------------------------
| SWIPER - PROJETOS REALIZADOS
|--------------------------------------------------------------------------
*/

const projetosSwiper = new Swiper(".projetos-swiper", {
    loop: true,
    grabCursor: true,
    slidesPerView: 1,
    spaceBetween: 0,

    autoplay: {
        delay: 3500,
        disableOnInteraction: false
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    }
});

/*
|--------------------------------------------------------------------------
| ANO AUTOMÁTICO DO FOOTER
|--------------------------------------------------------------------------
*/

const anoAtual = document.getElementById("anoAtual");

if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}


/*
|--------------------------------------------------------------------------
| HEADER FIXO
|--------------------------------------------------------------------------
*/

const header = document.getElementById("header");

window.addEventListener("scroll", function () {
    if (!header) {
        return;
    }

    header.classList.toggle("scrolled", window.scrollY > 20);
});
