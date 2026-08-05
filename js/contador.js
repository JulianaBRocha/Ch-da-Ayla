// =====================================
// CONTADOR
// =====================================

function iniciarContador() {

    atualizarContador();

    setInterval(atualizarContador, 1000);

}

function atualizarContador() {

    const dataEvento = new Date("2026-09-20T16:00:00").getTime();

    const agora = new Date().getTime();

    const distancia = dataEvento - agora;

    if (distancia <= 0) {

        document.getElementById("contador").innerHTML =

            "<h2>🎉 Hoje é o grande dia da Ayla!</h2>";

        return;

    }

    document.getElementById("dias").textContent =

        Math.floor(distancia / (1000 * 60 * 60 * 24));

    document.getElementById("horas").textContent =

        Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    document.getElementById("minutos").textContent =

        Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById("segundos").textContent =

        Math.floor((distancia % (1000 * 60)) / 1000);

}