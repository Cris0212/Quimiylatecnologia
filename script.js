const leftSubstance = document.getElementById('left-substance');
const rightSubstance = document.getElementById('right-substance');
const leftQty = document.getElementById('left-qty');
const rightQty = document.getElementById('right-qty');

const leftQtyValue = document.getElementById('left-qty-value');
const rightQtyValue = document.getElementById('right-qty-value');
const leftMass = document.getElementById('left-mass');
const rightMass = document.getElementById('right-mass');
const massDiff = document.getElementById('mass-diff');
const status = document.getElementById('status');
const beamZone = document.getElementById('beam-zone');
const massBoxLeft = document.getElementById('mass-box-left');
const massBoxRight = document.getElementById('mass-box-right');

function labelFromSelect(select){
  return select.options[select.selectedIndex].text.split('·')[0].trim();
}

function updateBalance(){
  const leftM = parseFloat(leftSubstance.value) * parseInt(leftQty.value, 10);
  const rightM = parseFloat(rightSubstance.value) * parseInt(rightQty.value, 10);
  const diff = Math.abs(leftM - rightM);

  leftQtyValue.textContent = `${leftQty.value} unidades`;
  rightQtyValue.textContent = `${rightQty.value} unidades`;

  leftMass.textContent = `${leftM.toFixed(1).replace('.0','')} g`;
  rightMass.textContent = `${rightM.toFixed(1).replace('.0','')} g`;
  massDiff.textContent = `${diff.toFixed(1).replace('.0','')} g`;

  massBoxLeft.innerHTML = `<strong>${labelFromSelect(leftSubstance)}</strong>${leftM.toFixed(1).replace('.0','')} g`;
  massBoxRight.innerHTML = `<strong>${labelFromSelect(rightSubstance)}</strong>${rightM.toFixed(1).replace('.0','')} g`;

  let tilt = 0;
  let leftDrop = 0;
  let rightDrop = 0;

  if(diff < 0.1){
    status.className = 'status ok';
    status.textContent = 'La balanza está equilibrada. Ambos lados tienen la misma masa.';
  } else if(leftM > rightM){
    tilt = -8;
    leftDrop = 18;
    rightDrop = -10;
    status.className = 'status danger';
    status.textContent = 'La balanza está inclinada hacia la izquierda.';
  } else {
    tilt = 8;
    leftDrop = -10;
    rightDrop = 18;
    status.className = 'status warn';
    status.textContent = 'La balanza está inclinada hacia la derecha.';
  }

  beamZone.style.setProperty('--tilt', `${tilt}deg`);
  beamZone.style.setProperty('--left-drop', `${leftDrop}px`);
  beamZone.style.setProperty('--right-drop', `${rightDrop}px`);
}

const phSubstance = document.getElementById('ph-substance');
const phLabel = document.getElementById('ph-label');
const phDesc = document.getElementById('ph-desc');
const phValue = document.getElementById('ph-value');
const phZone = document.getElementById('ph-zone');
const phStatus = document.getElementById('ph-status');
const phMarker = document.getElementById('ph-marker');

function updatePH(){
  const value = parseFloat(phSubstance.value);
  const text = phSubstance.options[phSubstance.selectedIndex].text.split('·')[0].trim();
  let zone = 'Neutra';
  let desc = `${text} se ubica cerca del punto neutro de la escala.`;
  let statusClass = 'status ok';
  let statusText = 'La sustancia seleccionada está en la zona neutra.';

  if(value < 7){
    zone = 'Ácida';
    desc = `${text} se clasifica como una sustancia ácida porque su pH es menor que 7.`;
    statusClass = 'status danger';
    statusText = 'La sustancia seleccionada está en la zona ácida.';
  } else if(value > 7){
    zone = 'Básica';
    desc = `${text} se clasifica como una sustancia básica porque su pH es mayor que 7.`;
    statusClass = 'status warn';
    statusText = 'La sustancia seleccionada está en la zona básica.';
  }

  phValue.textContent = value.toFixed(0);
  phZone.textContent = zone;
  phLabel.textContent = zone;
  phDesc.textContent = desc;
  phStatus.className = statusClass;
  phStatus.textContent = statusText;

  const percent = ((value - 1) / 13) * 100;
  phMarker.style.left = `calc(${percent}% - 3px)`;
}

const mixC1 = document.getElementById('mix-c1');
const mixV1 = document.getElementById('mix-v1');
const mixC2 = document.getElementById('mix-c2');
const mixV2 = document.getElementById('mix-v2');
const mixC1Value = document.getElementById('mix-c1-value');
const mixV1Value = document.getElementById('mix-v1-value');
const mixC2Value = document.getElementById('mix-c2-value');
const mixV2Value = document.getElementById('mix-v2-value');
const mixVTotal = document.getElementById('mix-vtotal');
const mixResult = document.getElementById('mix-result');
const mixLevel = document.getElementById('mix-level');
const mixStatus = document.getElementById('mix-status');
const liquidA = document.getElementById('liquid-a');
const liquidB = document.getElementById('liquid-b');
const liquidMix = document.getElementById('liquid-mix');

function updateMix(){
  const c1 = parseFloat(mixC1.value);
  const v1 = parseFloat(mixV1.value);
  const c2 = parseFloat(mixC2.value);
  const v2 = parseFloat(mixV2.value);

  const totalV = v1 + v2;
  const finalC = ((c1 * v1) + (c2 * v2)) / totalV;

  mixC1Value.textContent = `${c1.toFixed(0)}%`;
  mixV1Value.textContent = `${v1.toFixed(0)} mL`;
  mixC2Value.textContent = `${c2.toFixed(0)}%`;
  mixV2Value.textContent = `${v2.toFixed(0)} mL`;
  mixVTotal.textContent = `${totalV.toFixed(0)} mL`;
  mixResult.textContent = `${finalC.toFixed(1).replace('.0','')}%`;

  let level = 'Baja';
  let statusClass = 'status ok';
  let text = 'La mezcla tiene una concentración baja.';
  if(finalC >= 30 && finalC < 70){
    level = 'Intermedia';
    statusClass = 'status warn';
    text = 'La mezcla tiene una concentración intermedia.';
  } else if(finalC >= 70){
    level = 'Alta';
    statusClass = 'status danger';
    text = 'La mezcla tiene una concentración alta.';
  }
  mixLevel.textContent = level;
  mixStatus.className = statusClass;
  mixStatus.textContent = text;

  liquidA.style.height = `${Math.max(10, (v1 / 500) * 100)}%`;
  liquidB.style.height = `${Math.max(10, (v2 / 500) * 100)}%`;
  liquidMix.style.height = `${Math.min(90, Math.max(18, (totalV / 1000) * 100))}%`;

  const alphaA = 0.18 + (c1 / 100) * 0.65;
  const alphaB = 0.18 + (c2 / 100) * 0.65;
  const alphaMix = 0.18 + (finalC / 100) * 0.65;
  liquidA.style.background = `rgba(59,130,246,${alphaA.toFixed(2)})`;
  liquidB.style.background = `rgba(139,92,246,${alphaB.toFixed(2)})`;
  liquidMix.style.background = `rgba(99,102,241,${alphaMix.toFixed(2)})`;
}

[leftSubstance, rightSubstance, leftQty, rightQty].forEach(el => {
  el.addEventListener('input', updateBalance);
  el.addEventListener('change', updateBalance);
});

phSubstance.addEventListener('change', updatePH);

[mixC1, mixV1, mixC2, mixV2].forEach(el => {
  el.addEventListener('input', updateMix);
  el.addEventListener('change', updateMix);
});

updateBalance();
updatePH();
updateMix();
