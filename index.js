const KCALH_POR_TR = 3024;      // 1 TR = 3024 kcal/h
const BTUH_POR_TR  = 12000;     // 1 TR = 12000 BTU/h
const BTUH_POR_KCALH = 3.96; // 1 kcal/h = 3.96 BTU/h

const BAR_POR_PSI = 0.0689; // 1 psi = 0.0689 bar
const KPA_POR_PSI = 6.89;   // 1 psi = 6.89 kPa

const MM_POR_IN = 25.4;           // 1 pulgada = 25.4 mm

function num(mensaje, defecto="0") {
  const v = prompt(mensaje, defecto);
  if (v === null) return null;
  const n = parseFloat(String(v).replace(",", "."));
  if (Number.isNaN(n)) {
    alert("Número inválido.");
    return null;
  }
  return n;
}

function refrigeracionSimple() {
  const tipo = prompt(
    "Refrigeración:\n1) kcal/h → TR y BTU/h\n2) TR → kcal/h y BTU/h\n3) BTU/h → TR y kcal/h",
    "K"
  );
  if (tipo === null) return;

  const t = tipo.trim().toUpperCase();
  if (t === "K") {
    const kcalh = num("Ingresá kcal/h:", "3024");
    if (kcalh === null) return;
    const tr   = kcalh / KCALH_POR_TR;
    const btuh = kcalh * BTUH_POR_KCALH;
    alert(`TR: ${tr.toFixed(4)}\nBTU/h: ${btuh.toFixed(2)}`);
  } 
  
  else if (t === "T") {
    const tr = num("Ingresá TR:", "1");
    if (tr === null) return;
    const kcalh = tr * KCALH_POR_TR;
    const btuh  = tr * BTUH_POR_TR;
    alert(`kcal/h: ${kcalh.toFixed(2)}\nBTU/h: ${btuh.toFixed(0)}`);
  } 
  
  else if (t === "B") {
    const btuh = num("Ingresá BTU/h:", "12000");
    if (btuh === null) return;
    const tr    = btuh / BTUH_POR_TR;
    const kcalh = btuh / BTUH_POR_KCALH;
    alert(`TR: ${tr.toFixed(4)}\nkcal/h: ${kcalh.toFixed(2)}`);
  } 
  
  else {
    alert("Opción inválida.");
  }
}

function presionSimple() {
  const psi = num("Ingresá PSI:", "100");
  if (psi === null) return;
  const bar = psi * BAR_POR_PSI;
  const kpa = psi * KPA_POR_PSI;
  alert(`bar: ${bar.toFixed(4)}\nkPa: ${kpa.toFixed(2)}`);
}


function diametroSimple() {
  const pulgadas = num("Ingresá pulgadas (decimal, ej. 0.875):", "0.875");
  if (pulgadas === null) return;
  const mm = pulgadas * MM_POR_IN;
  alert(`${mm.toFixed(2)} mm`);
}

window.onload = function () {
  const opcion = prompt(
    "Conversor HVAC (Simple)\n1) Refrigeración\n2) Presión (PSI → bar/kPa)\n3) Diámetro (pulg → mm)",
    "1"
  );
  if (opcion === null) return;

  if (opcion.trim() === "1") {
    refrigeracionSimple();
  } else if (opcion.trim() === "2") {
    presionSimple();
  } else if (opcion.trim() === "3") {
    diametroSimple();
  } else {
    alert("Opción inválida.");
  }
};

