const PLA = {
  1: { nom: 'Córrer', tasques: [
    { id: 'correr', text: 'Córrer a les 7', ajuda: 'Trot suau, que puguis parlar. 5 minuts de caminar abans i després.' },
    { id: 'estirar', text: 'Estirar', ajuda: 'Quàdriceps, bessons i isquiotibials.' },
    { id: 'esmorzar', text: 'Esmorzar amb proteïna', ajuda: 'Civada amb plàtan, o torrades amb ou.' }
  ]},
  2: { nom: 'Córrer', tasques: [
    { id: 'correr', text: 'Córrer a les 7', ajuda: 'Trot suau, que puguis parlar.' },
    { id: 'estirar', text: 'Estirar', ajuda: 'Quàdriceps, bessons i isquiotibials.' },
    { id: 'esmorzar', text: 'Esmorzar amb proteïna', ajuda: 'Iogurt grec amb civada i fruita.' }
  ]},
  3: { nom: 'Descans', tasques: [
    { id: 'cuinar', text: 'Cuinar pollastre i moniato', ajuda: 'Per als tàpers de dijous i divendres.' },
    { id: 'gossos', text: 'Passejar amb els gossos', ajuda: 'Suma passos cap als 10.000.' }
  ]},
  4: { nom: 'Gimnàs: tren superior', tasques: [
    { id: 'taper', text: 'Tàper llest', ajuda: 'Pollastre, moniato o patata i amanida.' },
    { id: 'pit', text: 'Premsa de pit: 3x12', ajuda: 'Seu recte, empeny sense bloquejar els colzes.' },
    { id: 'remada', text: 'Remada asseguda: 3x12', ajuda: 'Treu el pit i porta els colzes enrere.' },
    { id: 'espatlles', text: 'Premsa d\'espatlles: 3x12', ajuda: 'Esquena recolzada, no arquegis.' },
    { id: 'jalon', text: 'Jalón al pit: 3x12', ajuda: 'Estira cap al pit, no darrere el coll.' },
    { id: 'biceps', text: 'Bíceps en politja: 2x12', ajuda: 'Colzes fixos al costat.' },
    { id: 'triceps', text: 'Tríceps en politja: 2x12', ajuda: 'Colzes fixos, estira fins baix.' },
    { id: 'abs', text: 'Abdominals: 3x15', ajuda: 'Moviment lent i controlat.' },
    { id: 'sauna', text: 'Sauna o hidromassatge', ajuda: 'Recuperació, 10 a 15 minuts.' }
  ]},
  5: { nom: 'Gimnàs: tren inferior', tasques: [
    { id: 'taper', text: 'Tàper llest', ajuda: 'Pollastre, moniato o patata i amanida.' },
    { id: 'premsa', text: 'Premsa de cames: 3x12', ajuda: 'Peus a l\'amplada de les espatlles, no bloquegis els genolls.' },
    { id: 'quad', text: 'Extensió de quàdriceps: 3x12', ajuda: 'Estira sense cop.' },
    { id: 'femoral', text: 'Curl femoral: 3x12', ajuda: 'Moviment lent a la tornada.' },
    { id: 'abduc', text: 'Abductors: 2x15', ajuda: 'Controla l\'obertura.' },
    { id: 'adduc', text: 'Adductors: 2x15', ajuda: 'Controla el tancament.' },
    { id: 'bessons', text: 'Bessons: 3x15', ajuda: 'Puja fins dalt i baixa lent.' },
    { id: 'abs', text: 'Abdominals o planxa: 3 sèries', ajuda: 'Planxa de 30 segons.' },
    { id: 'sauna', text: 'Sauna o hidromassatge', ajuda: 'Recuperació, 10 a 15 minuts.' }
  ]},
  6: { nom: 'Lliure', tasques: [ { id: 'gossos', text: 'Sortida llarga amb els gossos', ajuda: 'Si pots, suma passos.' } ]},
  0: { nom: 'Revisió de la setmana', tasques: [
    { id: 'pes', text: 'Pesar-me en dejú', ajuda: 'Apunta el pes.' },
    { id: 'reflexio', text: 'Cinc minuts de reflexió', ajuda: 'Com m\'he sentit aquesta setmana?' }
  ]}
};

const ara = new Date();
const clau = ara.toISOString().slice(0, 10);
const dia = ara.getDay();
const hora = ara.getHours();
const saludo = hora < 13 ? 'Bon dia' : (hora < 20 ? 'Bona tarda' : 'Bona nit');

function llegir() { return JSON.parse(localStorage.getItem('app2027') || '{}'); }
function desar(d) { localStorage.setItem('app2027', JSON.stringify(d)); }

const dades = llegir();
if (!dades[clau]) dades[clau] = { fet: {}, passos: 0 };

document.getElementById('salut').textContent = saludo + ', Pol';
document.getElementById('dataText').textContent = ara.toLocaleDateString('ca-ES', { weekday: 'long', day: 'numeric', month: 'long' }) + ' · ' + PLA[dia].nom;

const cont = document.getElementById('tasques');
PLA[dia].tasques.forEach(t => {
  const div = document.createElement('div');
  div.className = 'tasca';
  const marcat = dades[clau].fet[t.id] ? 'checked' : '';
  div.innerHTML = '<input type="checkbox" id="' + t.id + '" ' + marcat + '><label for="' + t.id + '">' + t.text + '<small>' + t.ajuda + '</small></label>';
  div.querySelector('input').addEventListener('change', e => {
    dades[clau].fet[t.id] = e.target.checked;
    desar(dades);
  });
  cont.appendChild(div);
});

const passos = document.getElementById('passos');
const cercle = document.getElementById('cercle');
function pintar() {
  const p = Number(passos.value) || 0;
  const pct = Math.min(p / 10000, 1) * 100;
  cercle.setAttribute('stroke-dasharray', pct + ' ' + (100 - pct));
}
passos.value = dades[clau].passos || '';
pintar();
passos.addEventListener('input', () => {
  dades[clau].passos = Number(passos.value) || 0;
  desar(dades);
  pintar();
});
