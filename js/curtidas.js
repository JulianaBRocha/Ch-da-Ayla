// =====================================
// CURTIDAS
// =====================================

let canalCurtidas = null;

function iniciarCurtidas() {

    ouvirCurtidas();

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

    await carregarAlbum();

    if (
        typeof atualizarStory === "function" &&
        viewer &&
        viewer.classList.contains("ativo")
    ) {

        atualizarStory();

    }

}

// =====================================
// OUVIR ALTERAÇÕES
// =====================================

function ouvirCurtidas() {

    if (canalCurtidas) return;

    canalCurtidas = db
        .channel("album")

    .on(
        "postgres_changes", {
            event: "UPDATE",
            schema: "public",
            table: "album"
        },
        async() => {

            await carregarAlbum();

            if (
                typeof atualizarStory === "function" &&
                viewer &&
                viewer.classList.contains("ativo")
            ) {

                atualizarStory();

            }

        }
    )

    .subscribe();

}