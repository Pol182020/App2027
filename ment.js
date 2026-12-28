const FRASES = [
  ['Cada dia és una oportunitat per començar de nou.', ''],
  ['No et comparis amb ningú. Compara’t amb qui eres ahir.', ''],
  ['La disciplina és un acte d’amor cap a tu mateix.', ''],
  ['Petits passos, cada dia, porten lluny.', ''],
  ['El ritual del matí marca el to de tot el dia.', ''],
  ['No es tracta de ser perfecte, es tracta de ser constant.', ''],
  ['Gaudeix de les coses petites: potser acaben sent les grans.', ''],
  ['El cos aconsegueix el que la ment creu possible.', ''],
  ['Avui fes-ho una mica millor que ahir.', ''],
  ['El millor moment per començar és ara.', '']
];

const ACORDS = [
  { acord: 'Parla amb integritat.', pregunta: 'Avui, he dit el que pensava i he fet el que he dit?' },
  { acord: 'No te’ls prenguis personalment.', pregunta: 'M’he pres alguna cosa personalment que no tocava?' },
  { acord: 'No suposis res.', pregunta: 'He suposat alguna cosa sense preguntar-ho?' },
  { acord: 'Fes-ho el millor que puguis.', pregunta: 'He fet el millor que podia avui, sense exigir-me més?' }
];

function clauDia() { return new Date().toISOString().slice(0, 10); }
function llegirDades() { return JSON.parse(localStorage.getItem('app2027') || '{}'); }
function desarDades(d) { localStorage.setItem('app2027', JSON.stringify(d)); }

const dades2 = llegirDades();
const c = clauDia();
if (!dades2[c]) dades2[c] = { fet: {}, passos: 0 };

// Dia de l'any per rotar frases i acords
const inici = new Date(new Date().getFullYear(), 0, 0);
const diaAny = Math.floor((new Date() - inici) / 86400000);

const f = FRASES[diaAny % FRASES.length];
document.getElementById('frase').textContent = f[0];
document.getElementById('autor').textContent = f[1];
const a = ACORDS[diaAny % ACORDS.length];
document.getElementById('acord').textContent = a.acord;
document.getElementById('pregunta').textContent = a.pregunta;

const camps = ['respostaPregunta', 'gratitud', 'guspira'];
camps.forEach(id => {
  document.getElementById(id).value = (dades2[c].ment && dades2[c].ment[id]) || '';
});

document.getElementById('botoDesa').addEventListener('click', () => {
  const d = llegirDades();
  if (!d[c]) d[c] = { fet: {}, passos: 0 };
  d[c].ment = {};
  camps.forEach(id => { d[c].ment[id] = document.getElementById(id).value; });
  desarDades(d);
  document.getElementById('botoDesa').textContent = 'Desat';
  setTimeout(() => { document.getElementById('botoDesa').textContent = 'Desar reflexió'; }, 1500);
});

// Pes setmanal
function pintarPes() {
  const d = llegirDades();
  const llista = d.pesos || [];
  document.getElementById('historialPes').innerHTML = llista.slice(-6).reverse().map(p => p.data + ': <b>' + p.kg + ' kg</b>').join('<br>');
}
document.getElementById('botoPes').addEventListener('click', () => {
  const v = Number(document.getElementById('pes').value);
  if (!v) return;
  const d = llegirDades();
  d.pesos = d.pesos || [];
  d.pesos.push({ data: clauDia(), kg: v });
  desarDades(d);
  document.getElementById('pes').value = '';
  pintarPes();
});
pintarPes();

// Barra de navegació
document.querySelectorAll('nav button').forEach(b => {
  b.addEventListener('click', () => {
    document.querySelectorAll('nav button').forEach(x => x.classList.remove('actiu'));
    document.querySelectorAll('.pantalla').forEach(x => x.classList.remove('actiu'));
    b.classList.add('actiu');
    document.getElementById(b.dataset.p).classList.add('actiu');
  });
});
