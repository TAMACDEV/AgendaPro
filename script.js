const clienteInput = document.getElementById("cliente");
const servicioInput = document.getElementById("servicio");
const horaInput = document.getElementById("hora");
const notasInput = document.getElementById("notas");
const btnAgendar = document.getElementById("agendar");
const listaCitas = document.getElementById("listaCitas");

let citas = JSON.parse(localStorage.getItem("citas")) || [];

function guardarCitas() {
    localStorage.setItem("citas", JSON.stringify(citas));
}

function mostrarCitas() {
    listaCitas.innerHTML = "";

    citas.sort((a, b) => a.hora.localeCompare(b.hora));

    citas.forEach((cita, index) => {
        const div = document.createElement("div");
        div.classList.add("cita");

        div.innerHTML = `
            <strong>${cita.hora}</strong><br>
            ${cita.cliente}<br>
            ${cita.servicio}<br>
            ${cita.notas ? "📝 " + cita.notas : ""}
            <button class="cancelar" onclick="cancelarCita(${index})">Cancelar</button>
        `;

        listaCitas.appendChild(div);
    });
}

function cancelarCita(index) {
    citas.splice(index, 1);
    guardarCitas();
    mostrarCitas();
}

btnAgendar.addEventListener("click", () => {
    const cliente = clienteInput.value.trim();
    const servicio = servicioInput.value.trim();
    const hora = horaInput.value;
    const notas = notasInput.value.trim();

    if (!cliente || !servicio || !hora) {
        alert("Completa los datos obligatorios");
        return;
    }

    const existe = citas.some(cita => cita.hora === hora);
    if (existe) {
        alert("Ya hay una cita en ese horario");
        return;
    }

    citas.push({ cliente, servicio, hora, notas });

    guardarCitas();
    mostrarCitas();

    clienteInput.value = "";
    servicioInput.value = "";
    horaInput.value = "";
    notasInput.value = "";
});

mostrarCitas();
