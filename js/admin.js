// ===============================================
// Painel Administrativo
// ===============================================

const login = document.getElementById("login");
const mensagemLogin =
    document.getElementById("mensagemLogin");
const painel = document.getElementById("painel");

const email = document.getElementById("email");
const senha = document.getElementById("senha");

const btnLogin = document.getElementById("btnLogin");
const btnSair = document.getElementById("btnSair");

const listaConfirmados =
    document.getElementById("listaConfirmados");

const listaPresentes =
    document.getElementById("listaPresentes");

const albumAdmin =
    document.getElementById("albumAdmin");

const btnAtualizarAlbum =
    document.getElementById("btnAtualizarAlbum");

const totalConfirmados =
    document.getElementById("totalConfirmados");

const totalPresentes =
    document.getElementById("totalPresentes");

const totalFotos =
    document.getElementById("totalFotos");


// ===============================================
// LOGIN
// ===============================================

if (btnLogin) {

    btnLogin.onclick = entrar;

}

if (btnSair) {

    btnSair.onclick = sair;

}

// ===============================================
// LOGIN COM SUPABASE AUTH
// ===============================================

async function entrar() {

    console.log("1 - Entrou na função");

    if (
        email.value.trim() === "" ||
        senha.value.trim() === ""
    ) {

        console.log("2 - Campos vazios");

        mensagemLogin.textContent =
            "Informe e-mail e senha.";

        return;

    }

    btnLogin.disabled = true;
    btnLogin.innerHTML = "Entrando...";

    console.log("3 - Chamando login do Supabase");

    const { data, error } = await db.auth.signInWithPassword({

        email: email.value.trim(),

        password: senha.value

    });

    console.log("4 - Resultado:", data);
    console.log("5 - Erro:", error);

    btnLogin.disabled = false;
    btnLogin.innerHTML = "🔐 Entrar";

    if (error) {

        mensagemLogin.textContent = error.message;

        return;

    }

    console.log("6 - Login OK");

    login.style.display = "none";

    painel.classList.remove("escondido");

    painel.style.display = "block";

    await carregarDashboard();

}

async function sair() {

    await db.auth.signOut();

    location.reload();

}

// ===============================================
// DASHBOARD
// ===============================================

async function carregarDashboard() {

    await carregarIndicadores();

    await carregarConfirmados();

    await carregarPresentes();

    await carregarAlbum();

}

// ===============================================
// INDICADORES
// ===============================================

async function carregarIndicadores() {

    // Confirmados
    const { count: confirmados } = await db
        .from("confirmados")
        .select("*", {
            count: "exact",
            head: true
        });

    totalConfirmados.textContent = confirmados || 0;


    // Presentes
    const { count: presentes } = await db
        .from("presentes")
        .select("*", {
            count: "exact",
            head: true
        });

    totalPresentes.textContent = presentes || 0;


    // Fotos
    const { count: fotos } = await db
        .from("album")
        .select("*", {
            count: "exact",
            head: true
        });

    totalFotos.textContent = fotos || 0;

}

// ===============================================
// BOTÃO ATUALIZAR
// ===============================================

if (btnAtualizarAlbum) {

    btnAtualizarAlbum.onclick = carregarDashboard;

}

// ===============================================
// CONFIRMADOS
// ===============================================

async function carregarConfirmados() {

    const { data, error } = await db
        .from("confirmados")
        .select("*")
        .order("created_at", {
            ascending: false
        });

    if (error) {
        console.log(error);
        return;
    }

    listaConfirmados.innerHTML = "";

    data.forEach(item => {

        listaConfirmados.innerHTML += `

            <tr>

                <td>${item.nome}</td>

                <td>${item.recado || "-"}</td>

                <td>${new Date(item.created_at).toLocaleDateString("pt-BR")}</td>

            </tr>

        `;

    });

}

// ===============================================
// PRESENTES
// ===============================================

async function carregarPresentes() {

    const { data, error } = await db
        .from("presentes")
        .select("*")
        .order("presente");

    if (error) {
        console.log(error);
        return;
    }

    listaPresentes.innerHTML = "";

    data.forEach(item => {

        listaPresentes.innerHTML += `

            <tr>

                <td>${item.nome}</td>

                <td>${item.presente}</td>

                <td>

                    <button
                        onclick="liberarPresente(${item.id})">

                        🔓 Liberar

                    </button>

                </td>

            </tr>

        `;

    });

}

// ===============================================
// LIBERAR PRESENTE
// ===============================================

async function liberarPresente(id) {

    if (!confirm("Liberar este presente?")) return;

    const { error } = await db
        .from("presentes")
        .delete()
        .eq("id", id);

    if (error) {

        alert(error.message);

        return;

    }

    carregarDashboard();

}

// ===============================================
// ÁLBUM
// ===============================================

async function carregarAlbum() {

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

    albumAdmin.innerHTML = "";

    data.forEach(foto => {

        albumAdmin.innerHTML += `

            <div class="foto-admin">

                <img
                    src="${foto.foto}"
                    alt="${foto.nome}"
                >

                <p>

                    <strong>${foto.nome}</strong>

                </p>

                <button
                    onclick="excluirFoto(${foto.id})">

                    🗑️ Excluir

                </button>

            </div>

        `;

    });

}

// ===============================================
// EXCLUIR FOTO
// ===============================================

async function excluirFoto(id) {

    const confirmar = confirm(

        "Deseja excluir esta foto?"

    );

    if (!confirmar) return;

    const { error } = await db

        .from("album")

    .delete()

    .eq("id", id);

    if (error) {

        alert(error.message);

        return;

    }

    carregarDashboard();

}

// ===============================================
// INICIAR
// ===============================================

window.addEventListener("load", async() => {

    const {

        data: { session }

    } = await db.auth.getSession();

    if (session) {

        login.style.display = "none";

        painel.classList.remove("escondido");

        painel.style.display = "block";

        carregarDashboard();

    } else {

        login.style.display = "flex";

        painel.classList.add("escondido");

    }

});