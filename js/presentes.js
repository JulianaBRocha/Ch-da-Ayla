// =====================================
// LISTA DE PRESENTES
// =====================================

const presentes = [

    ["🍼", "Fraldas P"],
    ["🍼", "Fraldas M"],
    ["🍼", "Fraldas G"],
    ["🍼", "Fraldas XG"],

    ["🧻", "Lenços umedecidos"],
    ["🧴", "Pomada"],
    ["🧼", "Kit Higiene"],
    ["🧺", "Cueiro"],
    ["🛁", "Toalha"],

    ["🧼", "Sabonete"],
    ["👕", "Kit Regata"],
    ["🧦", "Toca / Meia e Luva"],
    ["🧴", "Talco"],
    ["🍼", "Kit Mamadeiras"],

    ["🛁", "Banheira"],
    ["🛁", "Kit Banho"],
    ["🧴", "Sabonete Líquido"],
    ["🧴", "Shampoo"],
    ["🧴", "Condicionador"],

    ["🧰", "Kit de Cuidados"],
    ["🧻", "Paninhos de Boca"],
    ["🛁", "Ofurô Baby"],
    ["👕", "Kit Body Manga Curta"],
    ["👕", "Kit Body Manga Longa"],

    ["🥄", "Colher Dosadora"],
    ["👃", "Aspirador Nasal"],
    ["🧽", "Escova para Mamadeiras"],
    ["💨", "Nebulizador Portátil"],
    ["🎒", "Canguru"],

    ["🍼", "Chupetas"],
    ["🤱", "Almofada de Amamentação"]

];

// =====================================
// ITENS COM LIMITE
// =====================================

const itensUnicos = [

    "Kit Mamadeiras",
    "Toalha",
    "Kit de Cuidados",
    "Colher Dosadora",
    "Aspirador Nasal",
    "Escova para Mamadeiras",
    "Nebulizador Portátil",
    "Canguru",
    "Banheira",
    "Almofada de Amamentação"

];

// =====================================
// ITENS COM QUANTIDADE PERSONALIZADA
// =====================================

const limiteItens = {

    "Ofurô Baby": 2

};

const listaPresentes = document.getElementById("listaPresentes");

let meusPresentes = []; // =====================================
// INICIAR
// =====================================

async function iniciarPresentes() {

    mostrarMeuPresenteVazio();

    await buscarMeusPresentes();

    await renderizarPresentes();

}

// =====================================
// MOSTRAR CARD VAZIO
// =====================================

function mostrarMeuPresenteVazio() {

    const card = document.getElementById("meuPresente");

    if (card) {

        card.classList.add("escondido");

    }

}

// =====================================
// LIMPAR
// =====================================

function limparPresente() {

    meusPresentes = [];

    mostrarMeuPresenteVazio();

    renderizarPresentes();

}

// =====================================
// RENDERIZAR LISTA
// =====================================

async function renderizarPresentes() {

    if (!listaPresentes) return;

    listaPresentes.innerHTML = "";

    const { data: reservas } = await db
        .from("presentes")
        .select("presente");

    presentes.forEach(([emoji, nome]) => {

        const quantidade = reservas ?
            reservas.filter(item => item.presente === nome).length :
            0;

        let disponivel = true;

        // Apenas presentes com restrição ficam indisponíveis
        if (itensUnicos.includes(nome)) {

            disponivel = quantidade < 1;

        }

        if (limiteItens[nome]) {

            disponivel = quantidade < limiteItens[nome];

        }

        const card = document.createElement("div");

        card.className = "presente-card";

        if (!disponivel) {

            card.classList.add("indisponivel");

        }

        card.innerHTML = `

            <div class="emoji">

                ${emoji}

            </div>

            <h3>

                ${nome}

            </h3>

            <button
                ${!disponivel ? "disabled" : ""}>

                ${disponivel
                    ? "Escolher 🎁"
                    : "Indisponível"}

            </button>

        `;

        if (disponivel) {

            card
                .querySelector("button")
                .onclick = () => {

                    escolherPresente(nome);

                };

        }

        listaPresentes.appendChild(card);

    });

} // =====================================
// ESCOLHER PRESENTE
// =====================================

async function escolherPresente(nomePresente) {

    if (nomeConvidado === "") {

        mostrarToast(
            "⚠️ Confirme sua presença antes de escolher um presente.",
            "aviso"
        );

        return;

    }

    // Apenas verifica quantidade dos presentes com restrição
    if (
        itensUnicos.includes(nomePresente) ||
        limiteItens[nomePresente]
    ) {

        const { data: reservas, error } = await db
            .from("presentes")
            .select("id")
            .eq("presente", nomePresente);

        if (error) {

            console.log(error);

            mostrarToast(
                "Erro ao verificar disponibilidade.",
                "erro"
            );

            return;

        }

        const quantidade = reservas.length;

        // Itens únicos
        if (
            itensUnicos.includes(nomePresente) &&
            quantidade >= 1
        ) {

            mostrarToast(
                "❌ Este presente já foi reservado.",
                "erro"
            );

            return;

        }

        // Itens com quantidade personalizada
        if (
            limiteItens[nomePresente] &&
            quantidade >= limiteItens[nomePresente]
        ) {

            mostrarToast(
                "❌ Este presente atingiu o limite de reservas.",
                "erro"
            );

            return;

        }

    }

    // Reserva normalmente
    const { error } = await db
        .from("presentes")
        .insert([{
            nome: nomeConvidado,
            presente: nomePresente
        }]);

    if (error) {

        console.log(error);

        mostrarToast(
            "Erro ao reservar o presente.",
            "erro"
        );

        return;

    }

    mostrarToast(
        "🎁 Presente reservado com sucesso!",
        "sucesso"
    );

    await buscarMeusPresentes();

    await renderizarPresentes();

}

// =====================================
// BUSCAR MEUS PRESENTES
// =====================================

async function buscarMeusPresentes() {

    if (nomeConvidado === "") return;

    const { data, error } = await db
        .from("presentes")
        .select("presente")
        .eq("nome", nomeConvidado)
        .order("presente");

    if (error) {

        console.log(error);

        return;

    }

    meusPresentes = data || [];

    mostrarMeusPresentes();

} // =====================================
// MOSTRAR MEUS PRESENTES
// =====================================

function mostrarMeusPresentes() {

    const card = document.getElementById("meuPresente");

    const div = document.getElementById("presenteEscolhido");

    if (!card || !div) return;

    if (meusPresentes.length === 0) {

        card.classList.add("escondido");

        return;

    }

    card.classList.remove("escondido");

    let html = `

        <div class="meu-presente-card">

            <h3>

                🎁 Meus Presentes

            </h3>

            <ul class="lista-meus-presentes">

    `;

    meusPresentes.forEach(item => {

        html += `

            <li>

                ✔ ${item.presente}

            </li>

        `;

    });

    html += `

            </ul>

            <small>

                Obrigado por contribuir com a chegada da Ayla 💖

            </small>

        </div>

    `;

    div.innerHTML = html;

}