// =====================================
// NOTIFICAÇÕES
// =====================================

const listaNotificacoes =
    document.getElementById("listaNotificacoes");

const badgeNotificacao =
    document.getElementById("badgeNotificacao");

let quantidadeNotificacoes = 0;

function iniciarNotificacoes() {

    carregarNotificacoes();

    ouvirNotificacoes();

}

async function carregarNotificacoes() {

    const { data, error } = await db

        .from("notificacoes")

    .select("*")

    .order("created_at", {

        ascending: false

    });

    if (error) {

        console.log(error);

        return;

    }

    quantidadeNotificacoes = data.length;

    atualizarBadge();

    if (!listaNotificacoes) return;

    listaNotificacoes.innerHTML = "";

    data.forEach((item) => {

        const div = document.createElement("div");

        div.className = "notificacao-item";

        div.innerHTML = `

            <strong>📸 ${item.mensagem}</strong>

            <small>

                ${new Date(item.created_at).toLocaleString("pt-BR")}

            </small>

        `;

        listaNotificacoes.appendChild(div);

    });

}

function atualizarBadge() {

    if (!badgeNotificacao) return;

    badgeNotificacao.innerHTML = quantidadeNotificacoes;

}

function ouvirNotificacoes() {

    db.channel("notificacoes")

    .on(

        "postgres_changes",

        {

            event: "INSERT",

            schema: "public",

            table: "notificacoes"

        },

        () => {

            carregarNotificacoes();

        }

    )

    .subscribe();

}