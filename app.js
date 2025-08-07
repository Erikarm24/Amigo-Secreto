// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let nombres = [];

function agregarAmigo(){
    let amigoUsuario = document.getElementById("amigo").value;
    if(amigoUsuario == ""){
        alert("Por favor, ingrese un nombre valido");
        return;
    }else{
        nombres.push(amigoUsuario);
        limpiarCaja();
        mostrarNombres();
    }
}

function limpiarCaja(){
    document.querySelector("#amigo").value ="";
}

function mostrarNombres() {
    let saltos = nombres.join("<br>");
    asignarTexto("#listaAmigos", saltos);
}


function sortearAmigo(){
    if (nombres.length === 0) {
        alert("La lista está vacía.");
        return;
    }
    const indice = Math.floor(Math.random() * nombres.length);
    let amigoSeleccionado = nombres[indice];

    asignarTexto("#resultado", "El amigo secreto es: " + amigoSeleccionado);
}

function asignarTexto(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

