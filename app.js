let amigos = [];
let amigosSorteados = [];

function agregarAmigo() {
  let input = document.getElementById("nombreAmigo");
  let nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  amigos.push(nombre);
  mostrarLista();
  input.value = "";
}

function mostrarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    let li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert("No hay amigos para sortear.");
    return;
  }

  const disponibles = amigos.filter(amigo => !amigosSorteados.includes(amigo));

  if (disponibles.length === 0) {
    alert("Ya se sortearon todos los amigos.");
    return;
  }

  const indiceAleatorio = Math.floor(Math.random() * disponibles.length);
  const amigoSorteado = disponibles[indiceAleatorio];

  amigosSorteados.push(amigoSorteado);

  const ulResultado = document.getElementById("resultado");
  // Esto limpia TODO el contenido interno
  ulResultado.innerHTML = "";

  // Crear nuevo li con el resultado
  const li = document.createElement("li");
  li.textContent = `Amigo sorteado: ${amigoSorteado}`;

  // Agregar el li al ul
  ulResultado.appendChild(li);
}
