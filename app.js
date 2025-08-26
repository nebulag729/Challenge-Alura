// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

// Función para agregar un nombre al array y mostrarlo en la lista
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const valor = input.value;

  if (valor !== "") {
    amigos.push(valor); 

    const li = document.createElement("li");
    li.textContent = valor;
    document.getElementById("listaAmigos").appendChild(li);

    input.value = ""; 
  } else {
    alert("Por favor escribe un nombre.");
  }
}

// Función para sortear un amigo aleatorio
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("No hay amigos para sortear.");
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const nombreSorteado = amigos[indice];

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = ""; 

  const li = document.createElement("li");
  li.textContent = "Amigo sorteado: " + nombreSorteado;
  resultado.appendChild(li);

  amigos = [];

  
  const listaAmigos = document.getElementById("listaAmigos");
  listaAmigos.innerHTML = "";
}   