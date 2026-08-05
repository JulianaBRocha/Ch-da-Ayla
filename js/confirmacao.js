// =====================================
// CONFIRMAÇÃO DE PRESENÇA
// =====================================

const btnAbrir = document.getElementById("btnAbrir");
const abertura = document.getElementById("abertura");
const conteudo = document.getElementById("conteudo");
const musica = document.getElementById("musica");

const inputNome = document.getElementById("nome");
const inputRecado = document.getElementById("recado");

const btnConfirmar = document.getElementById("btnConfirmar");
const btnTrocarConvidado = document.getElementById("btnTrocarConvidado");

const mensagem = document.getElementById("mensagem");

let nomeConvidado = "";

function iniciarConfirmacao() {

    nomeConvidado = localStorage.getItem("convidado") || "";

    configurarAbertura();

    carregarConvidado();

    configurarBotaoConfirmar();

    configurarTrocaConvidado();

}

function configurarAbertura() {

    if (!btnAbrir) return;

    btnAbrir.addEventListener("click", async() => {

        abertura.style.opacity = "0";

        try {

            await musica.play();

        } catch (e) {

            console.log("Autoplay bloqueado.");

        }

        setTimeout(() => {

            abertura.style.display = "none";

            conteudo.classList.remove("escondido");

        }, 500);

    });

}

function carregarConvidado() {

    if (nomeConvidado === "") return;

    inputNome.value = nomeConvidado;

    inputNome.disabled = true;

    btnConfirmar.disabled = true;

    mensagem.innerHTML =

        `💖 Presença confirmada em nome de
    <strong>${nomeConvidado}</strong>.`;

    if (btnTrocarConvidado) {

        btnTrocarConvidado.classList.remove("escondido");

    }

}

function configurarBotaoConfirmar() {

    if (!btnConfirmar) return;

    btnConfirmar.addEventListener("click", () => {

        console.log("CLICOU");

        confirmarPresenca();

    });

}
async function confirmarPresenca() {

    try {

        console.log("1 - Iniciou");

        let nome = inputNome.value.trim().replace(/\s+/g, " ");
        let recado = inputRecado.value.trim();

        console.log("2 - Nome:", nome);

        if (nome === "") {

            mostrarToast("⚠️ Digite seu nome.", "aviso");
            return;

        }

        let partes = nome.split(" ");

        if (partes.length < 2) {

            mostrarToast("⚠️ Digite nome e sobrenome.", "aviso");
            return;

        }

        nome = partes.map(p =>
            p.charAt(0).toUpperCase() +
            p.slice(1).toLowerCase()
        ).join(" ");

        console.log("3 - Consultando Supabase...");

        const { data: jaExiste, error: erroBusca } = await db
            .from("confirmados")
            .select("id")
            .eq("nome", nome)
            .maybeSingle();

        console.log("4 - Resultado:", jaExiste, erroBusca);

        if (erroBusca) {

            console.log(erroBusca);

            mostrarToast("Erro ao consultar o banco.", "erro");

            return;

        }

        if (jaExiste) {

            mostrarToast("⚠️ Este nome já confirmou presença.", "aviso");

            return;

        }

        console.log("5 - Inserindo...");

        const { error } = await db
            .from("confirmados")
            .insert([{
                nome,
                recado
            }]);

        console.log("6 - Resultado insert:", error);

        if (error) {

            console.log(error);

            mostrarToast(error.message, "erro");

            return;

        }

        console.log("7 - Sucesso!");

        nomeConvidado = nome;

        localStorage.setItem("convidado", nome);

        inputNome.disabled = true;
        btnConfirmar.disabled = true;

        mensagem.innerHTML =
            `💖 Obrigado <strong>${nome}</strong>! Sua presença foi confirmada.`;

        mostrarToast(
            `💖 ${nome}, sua presença foi confirmada com sucesso!`,
            "sucesso"
        );

        if (btnTrocarConvidado) {

            btnTrocarConvidado.classList.remove("escondido");

        }

        if (typeof buscarMeuPresente === "function") {

            buscarMeusPresentes();;

        }

    } catch (e) {

        console.error("ERRO GERAL:", e);

    }

}

function configurarTrocaConvidado() {

    if (!btnTrocarConvidado) return;

    btnTrocarConvidado.addEventListener("click", () => {

        if (!confirm("Trocar convidado?")) return;

        localStorage.removeItem("convidado");

        nomeConvidado = "";

        inputNome.disabled = false;

        inputNome.value = "";

        inputRecado.value = "";

        btnConfirmar.disabled = false;

        mensagem.innerHTML = "";

        btnTrocarConvidado.classList.add("escondido");

        inputNome.focus();

        if (typeof limparPresente === "function") {

            limparPresente();

        }

    });

}