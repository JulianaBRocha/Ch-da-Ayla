// =====================================
// APP
// =====================================

window.addEventListener("load", () => {

    console.log("🚀 Projeto Ayla iniciado");

    // Contador
    if (typeof iniciarContador === "function") {
        iniciarContador();
    }

    if (typeof iniciarMusica === "function") {
        iniciarMusica();
    }

    // Confirmação de presença
    if (typeof iniciarConfirmacao === "function") {
        iniciarConfirmacao();
    }

    // Presentes
    if (typeof iniciarPresentes === "function") {
        iniciarPresentes();
    }

    // Álbum
    if (typeof iniciarAlbum === "function") {
        iniciarAlbum();
    }

    // Stories
    if (typeof iniciarStories === "function") {
        iniciarStories();
    }

    // Curtidas
    if (typeof iniciarCurtidas === "function") {
        iniciarCurtidas();
    }

    // Comentários
    if (typeof iniciarComentarios === "function") {
        iniciarComentarios();
    }

    // Notificações
    if (typeof iniciarNotificacoes === "function") {
        iniciarNotificacoes();
    }

    console.log("✅ Todos os módulos carregados.");

});

function toggleStories() {

    const conteudo = document.getElementById("conteudoStories");
    const icone = document.getElementById("iconeStories");

    if (conteudo.style.display === "none") {

        conteudo.style.display = "block";
        icone.textContent = "▼";

    } else {

        conteudo.style.display = "none";
        icone.textContent = "►";

    }

}

function toggleAlbum() {

    const conteudo = document.getElementById("conteudoAlbum");
    const icone = document.getElementById("iconeAlbum");

    if (conteudo.style.display === "none") {

        conteudo.style.display = "block";
        icone.textContent = "▼";

    } else {

        conteudo.style.display = "none";
        icone.textContent = "►";

    }

}

function iniciarMusica() {

    const btnMusica = document.getElementById("btnMusica");
    const iconeMusica = document.getElementById("iconeMusica");
    const musica = document.getElementById("musica");

    if (!btnMusica || !musica) return;

    btnMusica.onclick = () => {

        if (musica.paused) {

            musica.play();
            iconeMusica.textContent = "🎵";

        } else {

            musica.pause();
            iconeMusica.textContent = "🔇";

        }

    };

}