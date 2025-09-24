// Array para almacenar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    // Obtener el valor del campo de entrada
    const amigoInput = document.getElementById('amigo');
    const nombre = amigoInput.value.trim();

    // Validar que la entrada no esté vacía
    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }
    
    // Validar que el nombre solo contenga letras y espacios
    if (!/^[a-zA-Z\s]+$/.test(nombre)) {
        alert("Por favor, ingrese un nombre válido (solo letras y espacios).");
        return;
    }

    // Actualizar el array de amigos
    amigos.push(nombre);

    // Limpiar el campo de entrada
    amigoInput.value = "";

    // Actualizar la lista en pantalla
    actualizarLista();
}

// Función para actualizar la lista de amigos en pantalla
function actualizarLista() {
    const lista = document.getElementById('listaAmigos');
    // Limpiar la lista existente
    lista.innerHTML = "";
    
    // Iterar sobre el array y agregar cada nombre a la lista HTML
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

// Función para sortear un amigo de forma aleatoria
function sortearAmigo() {
    const resultadoElemento = document.getElementById('resultado');
    
    // Validar que haya amigos disponibles en la lista
    if (amigos.length < 2) {
        resultadoElemento.innerHTML = "Por favor, agregue al menos dos amigos para el sorteo.";
        return;
    }

    // Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    
    // Obtener el nombre sorteado
    const amigoSorteado = amigos[indiceAleatorio];

    // Mostrar el resultado en pantalla
    resultadoElemento.innerHTML = `¡El amigo secreto es: <span>${amigoSorteado}</span>!`;
    
    // Vaciar el array de amigos para el siguiente sorteo
    amigos = [];
    
    // Limpiar la lista visual en la pantalla
    actualizarLista();
}
