const montoInput = document.getElementById('montoInput');
const monedaOrigen = document.getElementById('monedaOrigen');
const monedaDestino = document.getElementById('monedaDestino');
const btnInvertir = document.getElementById('btnInvertir');
const simboloOrigen = document.getElementById('simboloOrigen');
const textoDetalle = document.getElementById('textoDetalle');
const textoResultado = document.getElementById('textoResultado');
const tasaUnitaria = document.getElementById('tasaUnitaria');
const botonesAtajo = document.querySelectorAll('.btn-atajo');

// Tasas referenciales base 1 USD
const tasasBaseUSD = {
  USD: 1,
  ARS: 1050.0,
  EUR: 0.92,
  BRL: 5.75,
  MXN: 20.15,
  CLP: 975.0,
  UYU: 42.5,
  GBP: 0.79,
  JPY: 153.5
};

const simbolos = {
  USD: '$',
  ARS: '$',
  EUR: '€',
  BRL: 'R$',
  MXN: '$',
  CLP: '$',
  UYU: '$U',
  GBP: '£',
  JPY: '¥'
};

// Formatear números con separador de miles y decimales
function formatearNumero(valor, decimales = 2) {
  return valor.toLocaleString('es-AR', {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales
  });
}

// Calcular y mostrar conversión
function convertirDivisa() {
  const monto = parseFloat(montoInput.value);
  const origen = monedaOrigen.value;
  const destino = monedaDestino.value;

  simboloOrigen.textContent = simbolos[origen] || '$';

  if (Number.isNaN(monto) || monto < 0) {
    textoDetalle.textContent = `0 ${origen} =`;
    textoResultado.textContent = `0,00 ${destino}`;
    return;
  }

  // Convertir primero a USD y luego a la moneda destino
  const montoEnUSD = monto / tasasBaseUSD[origen];
  const resultado = montoEnUSD * tasasBaseUSD[destino];
  const tasaDirecta = tasasBaseUSD[destino] / tasasBaseUSD[origen];

  const decimalesTasa = tasaDirecta < 0.01 ? 6 : tasaDirecta < 1 ? 4 : 2;

  textoDetalle.textContent = `${formatearNumero(monto, 2)} ${origen} =`;
  textoResultado.textContent = `${formatearNumero(resultado, 2)} ${destino}`;
  tasaUnitaria.textContent = `1 ${origen} = ${formatearNumero(tasaDirecta, decimalesTasa)} ${destino}`;
}

// Eventos en tiempo real
montoInput.addEventListener('input', convertirDivisa);
monedaOrigen.addEventListener('change', convertirDivisa);
monedaDestino.addEventListener('change', convertirDivisa);

// Invertir monedas
btnInvertir.addEventListener('click', () => {
  const temp = monedaOrigen.value;
  monedaOrigen.value = monedaDestino.value;
  monedaDestino.value = temp;
  convertirDivisa();
});

// Botones de montos rápidos
botonesAtajo.forEach((btn) => {
  btn.addEventListener('click', () => {
    montoInput.value = btn.dataset.monto;
    convertirDivisa();
  });
});

// Inicializar al cargar
convertirDivisa();
