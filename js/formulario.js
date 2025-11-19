function add() {
    let input_nombre = document.getElementById("id_nombre").value;
    let input_apellido = document.getElementById("id_apellido").value;
    let tabla = document.getElementById("tabla");

    let tbody = tabla.querySelector("tbody");

    let nuevaFila = document.createElement("tr");


    let celdaNombre = document.createElement("td");
    let celdaApellido = document.createElement("td");

    celdaNombre.textContent = input_nombre;
    celdaApellido.textContent = input_apellido;

    nuevaFila.appendChild(celdaNombre);
    nuevaFila.appendChild(celdaApellido);

    tbody.appendChild(nuevaFila);

    document.getElementById("id_nombre").value = "";
    document.getElementById("id_apellido").value = "";
}

function clear() {
    let input_nombre = document.getElementById("id_nombre").value;
    let input_apellido = document.getElementById("id_apellido").value;

    input_nombre.innerText = "";
    input_apellido.innerText = "";
}

