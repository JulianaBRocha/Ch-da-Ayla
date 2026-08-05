// =====================================
// ÁLBUM
// =====================================

const inputFotos = document.getElementById("inputFotos");
const btnEnviarFotos = document.getElementById("btnEnviarFotos");
const btnPrimeiraFoto = document.getElementById("btnPrimeiraFoto");
const btnPostarFotos = document.getElementById("btnPostarFotos");

const previewFotos = document.getElementById("previewFotos");
const galeria = document.getElementById("galeria");
const stories = document.getElementById("stories");
const semFotos = document.getElementById("semFotos");

let arquivosSelecionados = [];
let fotos = [];
let indiceAtual = 0;

// =====================================
// INICIAR
// =====================================

function iniciarAlbum() {

    configurarUpload();

    carregarAlbum();

}

// =====================================
// BOTÕES DE UPLOAD
// =====================================

function configurarUpload() {

    if (btnEnviarFotos) {

        btnEnviarFotos.onclick = abrirSeletorFotos;

    }

    if (btnPrimeiraFoto) {

        btnPrimeiraFoto.onclick = abrirSeletorFotos;

    }

}

// =====================================
// ABRIR SELETOR
// =====================================

function abrirSeletorFotos() {

    if (nomeConvidado == "") {

        mostrarToast(
            "⚠️ Confirme sua presença antes de enviar fotos.",
            "aviso"
        );

        return;

    }

    inputFotos.click();

}

// =====================================
// PREVIEW
// =====================================

inputFotos.addEventListener("change", (e) => {

    arquivosSelecionados = Array.from(e.target.files);

    previewFotos.innerHTML = "";

    if (arquivosSelecionados.length === 0) {

        btnPostarFotos.classList.add("escondido");

        return;

    }

    arquivosSelecionados.forEach((arquivo) => {

        const leitor = new FileReader();

        leitor.onload = (ev) => {

            const img = document.createElement("img");

            img.src = ev.target.result;

            img.className = "preview-item";

            previewFotos.appendChild(img);

        };

        leitor.readAsDataURL(arquivo);

    });

    btnPostarFotos.classList.remove("escondido");

});

// =====================================
// POSTAR FOTOS
// =====================================

btnPostarFotos.addEventListener("click", async() => {

    if (arquivosSelecionados.length === 0) return;

    btnPostarFotos.disabled = true;

    btnPostarFotos.innerHTML = "⏳ Publicando...";

    for (const arquivo of arquivosSelecionados) {

        const sucesso = await enviarFoto(arquivo);

        if (!sucesso) {

            btnPostarFotos.disabled = false;

            btnPostarFotos.innerHTML = "🚀 Postar Fotos";

            return;

        }

    }

    arquivosSelecionados = [];

    inputFotos.value = "";

    previewFotos.innerHTML = "";

    btnPostarFotos.disabled = false;

    btnPostarFotos.innerHTML = "🚀 Postar Fotos";

    btnPostarFotos.classList.add("escondido");

    await carregarAlbum();

    mostrarToast(
        "📸 Fotos publicadas com sucesso!",
        "sucesso"
    );

});


// =====================================
// ENVIAR FOTO
// =====================================

async function enviarFoto(file) {

    const nomeArquivo = Date.now() + "_" + file.name;

    // Upload para o Storage
    const { error } = await db.storage
        .from("fotos")
        .upload(nomeArquivo, file);

    if (error) {

        console.log(error);

        mostrarToast(
            "❌ Erro ao enviar a foto.",
            "erro"
        );

        return false;

    }

    // URL pública
    const { data } = db.storage
        .from("fotos")
        .getPublicUrl(nomeArquivo);

    // Salva no banco
    const { error: erroBanco } = await db
        .from("album")
        .insert([{
            nome: nomeConvidado,
            foto: data.publicUrl,
            curtidas: 0
        }]);

    if (erroBanco) {

        console.log(erroBanco);

        mostrarToast(
            "❌ Erro ao salvar a foto.",
            "erro"
        );

        return false;

    }

    return true;

}

// =====================================
// CARREGAR ÁLBUM
// =====================================

async function carregarAlbum() {

    if (!galeria) return;

    const { data, error } = await db
        .from("album")
        .select("*")
        .order("created_at", {
            ascending: false
        });

    if (error) {

        console.log(error);

        return;

    }

    fotos = data || [];

    galeria.innerHTML = "";

    stories.innerHTML = "";

    // Controle dos botões
    if (fotos.length === 0) {

        if (semFotos)
            semFotos.style.display = "block";

        if (btnPrimeiraFoto)
            btnPrimeiraFoto.classList.remove("escondido");

        if (btnEnviarFotos)
            btnEnviarFotos.classList.add("escondido");

    } else {

        if (semFotos)
            semFotos.style.display = "none";

        if (btnPrimeiraFoto)
            btnPrimeiraFoto.classList.add("escondido");

        if (btnEnviarFotos)
            btnEnviarFotos.classList.remove("escondido");

    }

    fotos.forEach((foto, indice) => {

        // ===============================
        // CARD DO ÁLBUM
        // ===============================

        const card = document.createElement("div");

        card.className = "foto-card";

        card.innerHTML = `

        <div class="foto-topo">

            <div class="avatar-iniciais">

                ${obterIniciais(foto.nome)}

            </div>

            <div class="foto-autor">

                <strong>${foto.nome}</strong>

                <small>

                    ${
                        foto.created_at
                        ? new Date(foto.created_at).toLocaleString("pt-BR")
                        : ""
                    }

                </small>

            </div>

        </div>

        <img
            class="foto-album"
            src="${foto.foto}"
        >

        <div class="foto-rodape">

            <button
                class="btn-curtir"
                onclick="curtirFoto(${foto.id})">

                ❤️ <span>${foto.curtidas ?? 0}</span>

            </button>

            <button
                class="btn-story"
                onclick="abrirStory(${indice})">

                📖 Story

            </button>

        </div>

    `;

        galeria.appendChild(card);

        // ===============================
        // STORY
        // ===============================

        const story = document.createElement("div");

        story.className = "story-item";

        story.innerHTML = `

        <div class="story-avatar">

            ${obterIniciais(foto.nome)}

        </div>

        <span>

            ${foto.nome.split(" ")[0]}

        </span>

    `;

        story.onclick = () => {

            abrirStory(indice);

        };

        stories.appendChild(story);

        // Clique na foto abre o Story

        card.querySelector(".foto-album").onclick = () => {

            abrirStory(indice);

        };

    });

}

// =====================================
// CURTIR FOTO
// =====================================

async function curtirFoto(id) {

    const foto = fotos.find(f => f.id == id);

    if (!foto) return;

    const total = (foto.curtidas || 0) + 1;

    const { error } = await db
        .from("album")
        .update({
            curtidas: total
        })
        .eq("id", id);

    if (error) {

        console.log(error);

        mostrarToast(
            "❌ Erro ao curtir a foto.",
            "erro"
        );

        return;

    }

    foto.curtidas = total;

    carregarAlbum();

}

// =====================================
// TEMPO REAL
// =====================================

let canalAlbum = null;

function ouvirAlbum() {

    if (canalAlbum) return;

    canalAlbum = db
        .channel("album")

    .on(
        "postgres_changes", {
            event: "*",
            schema: "public",
            table: "album"
        },
        async() => {

            await carregarAlbum();

        }
    )

    .subscribe();

}

// =====================================
//  INICIAR TEMPO REAL
// =====================================

ouvirAlbum();

// ====================================
//  AVATAR COM INICIAIS
// =====================================

function obterIniciais(nome) {

    const partes = nome.trim().split(" ");

    if (partes.length === 1) {

        return partes[0].substring(0, 2).toUpperCase();

    }

    return (
        partes[0][0] +
        partes[partes.length - 1][0]
    ).toUpperCase();

}