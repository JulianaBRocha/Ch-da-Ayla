function mostrarToast(texto, tipo = "info") {

    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.className = "toast " + tipo;

    toast.innerHTML = texto;

    toast.classList.add("mostrar");

    setTimeout(() => {

        toast.classList.remove("mostrar");

    }, 3500);

}