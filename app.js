const inputLimite = document.getElementById("limite");
const botonGenerar = document.getElementById("generar");
const salida = document.getElementById("salida");
const botonBuscar = document.getElementById("buscar");
const busquedaInput = document.getElementById("busqueda");
const resultados = document.getElementById("resultados");

function crearWorker(fn) {
  const blob = new Blob(["onmessage = " + fn.toString()], { type: "application/javascript" });
  const url = URL.createObjectURL(blob);
  return new Worker(url);
}

function workerPares(e) {
  const limite = e.data;
  let pares = [];
  let paresNum = 2;
  for (let i = 0; i < limite; i++) {
    pares.push(paresNum);
    paresNum += 2;
  }
  postMessage(pares.join(", "));
}

function workerImpares(e) {
  const limite = e.data;
  let impares = [];
  let imparesNum = 1;
  for (let i = 0; i < limite; i++) {
    impares.push(imparesNum);
    imparesNum += 2;
  }
  postMessage(impares.join(", "));
}

function cribaEratostenes(limite) {
  if (limite < 2) return [];
  
  const numeros = new Array(limite + 1).fill(true);
  numeros[0] = numeros[1] = false;
  
  for (let i = 2; i <= Math.sqrt(limite); i++) {
    if (numeros[i]) {
      for (let j = i * i; j <= limite; j += i) {
        numeros[j] = false;
      }
    }
  }
  
  const primos = [];
  for (let i = 2; i <= limite; i++) {
    if (numeros[i]) primos.push(i);
  }
  
  return primos;
}

function busquedaBinaria(arr, palabra) {
  let izquierda = 0;
  let derecha = arr.length - 1;

  while (izquierda <= derecha) {
    const medio = Math.floor((izquierda + derecha) / 2);
    if (arr[medio] === palabra) {
      return medio;
    }
    if (arr[medio] < palabra) {
      izquierda = medio + 1;
    } else {
      derecha = medio - 1;
    }
  }
  return -1;
}

botonGenerar.addEventListener("click", () => {
  resultados.textContent = "Calculando...\n";
  const limite = parseInt(inputLimite.value);
  const wPares = crearWorker(workerPares);
  const wImpares = crearWorker(workerImpares);

  wPares.onmessage = (e) => {
    resultados.textContent += `Pares: ${e.data}\n`;
  };
  
  wImpares.onmessage = (e) => {
    resultados.textContent += `Impares: ${e.data}\n`;
  };

  wPares.postMessage(limite);
  wImpares.postMessage(limite);

  const primos = cribaEratostenes(limite);
  resultados.textContent += `Primos: ${primos.join(", ")}\n`;
});

botonBuscar.addEventListener("click", () => {
  const palabra = busquedaInput.value.trim();
  const texto = salida.value;
  const palabras = texto.split(/\s+/).filter(p => p.length > 0).sort();
  
  const resultado = busquedaBinaria(palabras, palabra);
  if (resultado !== -1) {
    resultados.textContent += `Palabra "${palabra}" encontrada`;
  } else {
    resultados.textContent += `Palabra "${palabra}" no encontrada\n`;
  }
});