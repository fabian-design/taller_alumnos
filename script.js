let editando = null;

// ================== AGREGAR / GUARDAR ==================
function agregar() {

    const cliente = document.getElementById("cliente").value;
    const modelo = document.getElementById("modelo").value;
    const falla = document.getElementById("falla").value;
    const reparacion = document.getElementById("reparacion").value;

    // ===== SI ESTÁ EDITANDO =====
    if (editando) {

        const celdas = editando.getElementsByTagName("td");

        celdas[0].innerText = cliente;
        celdas[1].innerText = modelo;
        celdas[2].innerText = falla;
        celdas[3].innerText = reparacion;

        editando = null;

    } else {

        // ===== NUEVA FILA =====
        const tabla = document.getElementById("tabla");

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${cliente}</td>
            <td>${modelo}</td>
            <td>${falla}</td>
            <td>${reparacion}</td>
            <td>
                <button onclick="editar(this)">Editar</button>
                <button onclick="eliminar(this)">Eliminar</button>
            </td>
        `;

        tabla.appendChild(fila);
    }

    limpiar();
}

// ================== ELIMINAR ==================
function eliminar(boton) {
    boton.parentNode.parentNode.remove();
}

// ================== EDITAR ==================
function editar(boton) {

    editando = boton.parentNode.parentNode;

    const celdas = editando.getElementsByTagName("td");

    document.getElementById("cliente").value = celdas[0].innerText;
    document.getElementById("modelo").value = celdas[1].innerText;
    document.getElementById("falla").value = celdas[2].innerText;
    document.getElementById("reparacion").value = celdas[3].innerText;
}

// ================== LIMPIAR ==================
function limpiar() {

    document.getElementById("cliente").value = "";
    document.getElementById("modelo").value = "";
    document.getElementById("falla").value = "";
    document.getElementById("reparacion").value = "";
}