/* Leituras Católicas: página de vendas. Os botões levam à Google Play; o endereço fica em montar-pagina.py. */
const raiz = document.documentElement;
window.paginaPronta = true;

/* Os trechos são cópia fiel dos textos do app (conteudo.db): o primeiro de "Para começar" de cada vício. */
const VICIOS = [
  { id: 'vangloria', nome: 'Vanglória', def: 'A vanglória é o desejo desordenado de glória e de louvor.', titulo: 'O dano que a vanglória traz consigo', autor: 'Pe. Afonso Rodrigues, S.J.', foto: 'pe-afonso-rodrigues-s-j', obra: 'Exercício de Perfeição e Virtudes Cristãs',
    texto: 'Não nos faz este vício deixar de trabalhar, diz São Basílio, pois isso ainda não seria tanto dano, tirar-nos o prêmio não trabalhando; mas espera que nos cansemos e façamos as boas obras, e então nos rouba e despoja delas, tirando-nos o prêmio. É, diz, como um corsário que está escondido em emboscada, esperando que saia do porto o navio muito carregado de mercadorias, e então faz o seu assalto.' },
  { id: 'inveja', nome: 'Inveja', def: 'A inveja é a tristeza pelo bem do próximo.', titulo: 'Não há paixão mais perniciosa que a inveja', autor: 'São Basílio Magno', foto: 'sao-basilio-magno', obra: 'Homilias Morais',
    texto: 'Não há paixão mais perniciosa que a inveja. Ela prejudica menos aqueles a quem ataca do que aquele que a sente e que nela encontra um carrasco doméstico. A inveja mina e consome aqueles de quem se apodera, como a ferrugem rói o ferro.' },
  { id: 'acidia', nome: 'Acídia', def: 'A acídia é a tristeza diante do bem espiritual.', titulo: 'O sexto combate é contra o espírito da acídia', autor: 'São João Cassiano', foto: 'sao-joao-cassiano', obra: 'Instituições Cenobíticas',
    texto: 'É vizinha da tristeza e é experimentada sobretudo pelos que vagueiam e pelos solitários, e é um inimigo mais hostil e frequente para os que moram no deserto, inquietando o monge principalmente por volta da hora sexta, como uma febre que sobrevém em tempo fixo, trazendo à alma enferma, nas horas costumadas e estabelecidas, os ardores ardentíssimos dos seus acessos. Enfim, alguns dos anciãos declaram que este é o demônio do meio-dia, de que se fala no salmo noventa.' },
  { id: 'ira', nome: 'Ira', def: 'A ira é o desejo desordenado de vingança.', titulo: 'Contra os iracundos: a medicina da ira', autor: 'São Basílio Magno', foto: 'sao-basilio-magno', obra: 'Homilias Morais',
    texto: 'Sim, sem dúvida: uma vez que a ira, banindo a razão, se apodera de todas as faculdades da alma, transforma o homem numa fera, não lhe permite mais ser homem nem usar da sua inteligência natural. O que o veneno faz nos animais venenosos, a ira o faz naqueles que ela anima: ficam raivosos como cães, lançam-se como escorpiões, mordem como serpentes.' },
  { id: 'avareza', nome: 'Avareza', def: 'A avareza é o amor desordenado das riquezas.', titulo: 'O desatino de desejar continuamente o que não sacia', autor: 'Frei Luís de Granada, O.P.', foto: 'frei-luis-de-granada-o-p', obra: 'Guia de Pecadores',
    texto: 'Porque, por muito que tenhas, sempre cobiças o que te falta e sempre estás suspirando por mais. De modo que o triste coração, percorrendo as coisas do mundo, cansa-se e não se farta; bebe e não apaga a sede, porque não faz caso do que tem, mas do que poderia ter a mais; e não sente menos pena pelo que não alcança do que contentamento pelo que possui; nem se farta mais de ouro do que o seu coração de ar.' },
  { id: 'gula', nome: 'Gula', def: 'A gula é o desejo desordenado de comer e de beber.', titulo: 'Remédios contra a gula', autor: 'Frei Luís de Granada, O.P.', foto: 'frei-luis-de-granada-o-p', obra: 'Guia de Pecadores',
    texto: 'Por isso começa pela gula, se queres alcançar vitória; porque, se não vences primeiro esta, em vão trabalharás nas outras. Porque só poderás subjugar os inimigos que vêm de fora quando tiveres matado os que nascem de dentro. E com pouco fruto faz guerra aos estranhos quem dentro da sua casa tem os inimigos.' },
  { id: 'luxuria', nome: 'Luxúria', def: 'A luxúria é o desejo desordenado do prazer carnal.', titulo: 'Remédios contra a luxúria', autor: 'Frei Luís de Granada, O.P.', foto: 'frei-luis-de-granada-o-p', obra: 'Guia de Pecadores',
    texto: 'Este é um dos vícios mais comuns, mais corsários e mais furiosos em atacar que existem. Porque (como diz São Bernardo), entre todas as batalhas dos cristãos, as mais duras são as da castidade, onde a luta é de cada dia e a vitória muito rara.' },
];

const medalhas = document.querySelector('.medalhas');
const folha = document.querySelector('.folha-texto');
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
function escolher(v) {
  medalhas.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === v.id)));
  folha.querySelector('.definicao').textContent = v.def;
  folha.querySelector('h3').textContent = v.titulo;
  folha.querySelector('.autor img').src = `img/autor-${v.foto}.webp`;
  folha.querySelector('.autor b').textContent = v.autor;
  folha.querySelector('.autor i').textContent = v.obra;
  folha.querySelector('blockquote').textContent = v.texto;
  if (folha.animate && !calmo)
    [...folha.children].forEach((c, i) => c.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 50, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
}
for (const v of VICIOS) {
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.id = v.id;
  b.setAttribute('aria-pressed', String(v.id === 'ira'));
  b.innerHTML = `<img src="img/talha-${v.id}.webp" alt="" width="400" height="400" loading="lazy"><span>${v.nome}</span>`;
  b.addEventListener('click', () => escolher(v));
  medalhas.append(b);
}
escolher(VICIOS.find((v) => v.id === 'ira'));

/* A lista completa das obras abre numa janela por cima da página. */
const janela = document.getElementById('lista-obras');
document.getElementById('abrir-lista').addEventListener('click', () => janela.showModal());
janela.querySelector('.fechar').addEventListener('click', () => janela.close());
janela.addEventListener('click', (e) => { if (e.target === janela) janela.close(); });

/* No celular, a fila dos vícios começa com o escolhido no meio. */
const fila = document.querySelector('.medalhas');
const escolhido = fila && fila.querySelector('[aria-pressed="true"]');
if (escolhido) fila.scrollLeft = escolhido.offsetLeft - fila.offsetLeft - (fila.clientWidth - escolhido.offsetWidth) / 2;

/* A barra do topo ganha fundo quando a página rola. */
const topo = document.querySelector('.topo');

/* Os títulos sobem palavra por palavra: cada palavra ganha uma máscara. */
document.querySelectorAll('.sobe').forEach((h) => {
  const palavras = h.textContent.trim().split(/\s+/);
  h.setAttribute('aria-label', h.textContent.trim());
  h.innerHTML = palavras.map((w, j) => `<span class="pal" aria-hidden="true"><span style="--j:${j}">${w}</span></span>`).join(' ');
});

/* As partes de cada seção entram uma vez, ao aparecer. Sem o script, tudo fica visível. */
const partes = document.querySelectorAll('.entra, .sobe');
if ('IntersectionObserver' in window && !calmo) {
  /* Os livros e os rostos de uma mesma fila entram um depois do outro. */
  document.querySelectorAll('.fila, .grade, .rostos').forEach((f) => [...f.children].forEach((li, i) => (li.matches('.entra') ? li : li.querySelector('.entra'))?.style.setProperty('--i', i % 8)));
  const olho = new IntersectionObserver((vistos) => {
    for (const v of vistos) if (v.isIntersecting) { v.target.classList.add('visto'); olho.unobserve(v.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  partes.forEach((p) => olho.observe(p));
  /* Os números contam até o valor. */
  const conta = new IntersectionObserver((vistos) => {
    for (const v of vistos) if (v.isIntersecting) {
      conta.unobserve(v.target);
      const fim = Number(v.target.dataset.conta), t0 = performance.now();
      const passo = (t) => { const k = Math.min(1, (t - t0) / 1600); v.target.textContent = Math.round(fim * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(passo); };
      requestAnimationFrame(passo);
    }
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-conta]').forEach((el) => conta.observe(el));
} else partes.forEach((p) => p.classList.add('visto'));

/* Os vídeos do app tocam só enquanto estão na tela. */
const videos = document.querySelectorAll('.fone video');
if (calmo || !('IntersectionObserver' in window)) videos.forEach((v) => (v.controls = true));
else {
  const tela = new IntersectionObserver((vistos) => {
    for (const v of vistos) {
      if (v.isIntersecting) v.target.play().catch(() => (v.target.controls = true));
      else v.target.pause();
    }
  }, { threshold: 0.35 });
  videos.forEach((v) => tela.observe(v));
}

/* As cenas: enquanto a página rola, cada cena recebe em --p quanto dela já passou (de 0 a 1).
   O CSS faz o resto. Nada prende a rolagem: a barra de rolagem continua dizendo a verdade. */
const cenas = [...document.querySelectorAll('[data-cena]')];
const derivas = [...document.querySelectorAll('[data-deriva]')];
const nave = document.querySelector('.nave');
const abertura = document.querySelector('.abertura');
const palcoNave = nave && nave.querySelector('.nave-palco');
const livrosNave = nave ? [...nave.querySelectorAll('.trilho > li')] : [];
let navePresa = false;
/* A sonda mede a altura da tela com a barra de endereço à mostra (100svh). Essa altura não muda durante a rolagem,
   e é por ela que as cenas se ligam: assim nada muda de tamanho quando a barra some ou volta. */
const sonda = document.createElement('div');
sonda.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none';
document.body.append(sonda);
const ALTURA_MINIMA = 620;
let largura = 0, altura = 0;
function medir() {
  largura = innerWidth;
  altura = sonda.offsetHeight;
  /* As cenas valem no computador e no celular; cada uma se liga só na tela em que cabe. */
  raiz.classList.toggle('cenas', !calmo);
  raiz.classList.toggle('alta', !calmo && altura >= ALTURA_MINIMA);
  raiz.classList.toggle('em-pe', altura > largura);
  if (abertura) {
    /* No celular, o retábulo começa logo abaixo do texto da abertura. */
    const palco = abertura.querySelector('.palco'), fala = abertura.querySelector('.fala');
    palco.style.setProperty('--chao', Math.round(fala.offsetTop + fala.offsetHeight + 14) + 'px');
  }
  if (!nave) return;
  /* A altura da fila nunca é zerada para medir: zerar encolhia a página e fazia a rolagem pular para trás. */
  const trilho = nave.querySelector('.trilho');
  navePresa = raiz.classList.contains('cenas') && getComputedStyle(palcoNave).position === 'sticky';
  const sobra = (navePresa ? Math.max(0, trilho.scrollWidth - raiz.clientWidth) : 0) + 'px';
  if (nave.style.getPropertyValue('--extra') !== sobra) nave.style.setProperty('--extra', sobra);
  if (navePresa) {
    /* Em tela baixa, o livro diminui até a fila inteira (título, livro, prateleira e legenda) caber na tela. */
    const cabeca = nave.querySelector('.c');
    const n = (el, prop) => parseFloat(getComputedStyle(el)[prop]) || 0;
    let legenda = 0;
    for (const li of livrosNave) legenda = Math.max(legenda, li.querySelector('.rotulo').offsetHeight);
    const resto = n(palcoNave, 'paddingTop') + n(palcoNave, 'paddingBottom') + cabeca.offsetHeight + n(cabeca, 'marginBottom')
      + n(trilho, 'paddingTop') + n(trilho, 'paddingBottom') + livrosNave[0].querySelector('.tabua').offsetHeight + legenda;
    const cabe = Math.max(190, Math.floor(altura - resto - 6)) + 'px';
    if (nave.style.getPropertyValue('--cabe') !== cabe) nave.style.setProperty('--cabe', cabe);
  }
}
let pedido = 0;
function quadro() {
  pedido = 0;
  topo.classList.toggle('cheio', scrollY > 40);
  const alto = innerHeight, palco = altura || alto;
  for (const c of cenas) {
    const r = c.getBoundingClientRect();
    const curso = r.height - palco;
    const p = curso > 0 ? Math.min(1, Math.max(0, -r.top / curso)) : 0;
    (c.querySelector('.palco') || c).style.setProperty('--p', p.toFixed(4));
    if (c === abertura) { c.classList.toggle('passou', p > 0.22); c.classList.toggle('fim', p > 0.45); }
  }
  /* No celular, com a fila presa, cada livro vira de frente ao passar pelo meio da tela. */
  if (navePresa && innerWidth < 1000) {
    const rn = nave.getBoundingClientRect();
    if (rn.bottom > 0 && rn.top < alto) for (const li of livrosNave) {
      const r = li.getBoundingClientRect();
      const v = Math.min(1, Math.abs((r.left + r.width / 2 - innerWidth / 2) / innerWidth));
      li.style.setProperty('--gira', (-6 - 30 * v).toFixed(1) + 'deg');
      li.style.setProperty('--cresce', (1 - 0.08 * v).toFixed(3));
    }
  }
  for (const d of derivas) {
    const r = d.getBoundingClientRect();
    if (r.bottom < -200 || r.top > alto + 200) continue;
    d.style.setProperty('--d', (((r.top + r.height / 2) - alto / 2) / alto).toFixed(3));
  }
}
const pedir = () => { if (!pedido) pedido = requestAnimationFrame(quadro); };
addEventListener('scroll', pedir, { passive: true });
/* No celular, a barra de endereço some e volta durante a rolagem: a largura e a altura da sonda continuam as mesmas, e nada é medido de novo. */
addEventListener('resize', () => { if (innerWidth !== largura || sonda.offsetHeight !== altura) medir(); pedir(); });
addEventListener('load', () => { medir(); pedir(); });
/* Quando as letras chegam, as legendas mudam de altura: a fila é medida de novo. Isso mexe só dentro da tela presa, não na altura da página. */
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { medir(); pedir(); });
medir();
quadro();
