// =====================================
// STORIES
// =====================================

const viewer = document.getElementById("storyViewer");

const storyImage = document.getElementById("storyImage");

const storyNome = document.getElementById("storyNome");

const storyData = document.getElementById("storyData");

const fecharStory = document.getElementById("fecharStory");

const btnCurtir = document.getElementById("btnCurtirStory");

const btnBaixar = document.getElementById("btnBaixarStory");

const storyCurtidas = document.getElementById("storyCurtidas");

const barraStory = document.getElementById("storyProgress");

let indiceStory = 0;

function iniciarStories() {

    if (fecharStory) {
        fecharStory.onclick = fecharStories;
    }

    if (viewer) {

        viewer.addEventListener("click", (e) => {

            if (e.target === viewer) {
                fecharStories();
            }

        });

    }
    if (btnBaixar) {

        btnBaixar.onclick = async() => {

            const url = fotos[indiceStory].foto;

            const resposta = await fetch(url);

            const blob = await resposta.blob();

            const arquivo = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = arquivo;

            link.download = `Ayla_${fotos[indiceStory].nome}_${Date.now()}.jpg`;

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            URL.revokeObjectURL(arquivo);

        };

    }

    if (btnCurtir) {

        btnCurtir.onclick = async() => {

            await curtirFoto(fotos[indiceStory].id);

            atualizarStory();

        };

    }

}

function abrirStory(indice) {

    console.log(fotos[indice]);

    indiceStory = indice;

    atualizarStory();

    viewer.classList.add("ativo");

}

function atualizarStory() {

    if (!fotos[indiceStory]) return;

    const foto = fotos[indiceStory];

    storyImage.src = foto.foto;

    storyNome.textContent = foto.nome;

    const iniciais = foto.nome
        .trim()
        .split(" ")
        .map(p => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    document.getElementById("storyIniciais").textContent = iniciais;

    storyData.textContent = new Date(

        foto.created_at

    ).toLocaleString("pt-BR");

    storyCurtidas.textContent =
        `❤️ ${foto.curtidas ?? 0}`;



    barraStory.classList.remove("animando");

    void barraStory.offsetWidth;

    barraStory.classList.add("animando");

}

function fecharStories() {

    viewer.classList.remove("ativo");

}

function proximaStory() {

    indiceStory++;

    if (indiceStory >= fotos.length) {

        indiceStory = 0;

    }

    atualizarStory();

}

function storyAnterior() {

    indiceStory--;

    if (indiceStory < 0)

        indiceStory = fotos.length - 1;

    atualizarStory();

}

if (storyImage) {

    storyImage.addEventListener("click", (e) => {

        const metade = storyImage.clientWidth / 2;

        if (e.offsetX > metade) {

            proximaStory();

        } else {

            storyAnterior();

        }

    });

}

setInterval(() => {

    if (viewer && viewer.classList.contains("ativo")) {

        proximaStory();

    }

}, 7000);


btnCurtir.onclick = async() => {

    await curtirFoto(
        fotos[indiceStory].id
    );

    atualizarStory();

};