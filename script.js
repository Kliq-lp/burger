// ===== Experiência ao rolar: 5 atos, cada rolagem revela uma camada =====
(function () {
  var historia = document.getElementById('historia');
  if (!historia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var palco = document.getElementById('palco');
  var palavra = document.getElementById('palavraFundo');
  var fotos = {
    classico: document.getElementById('fotoClassico'),
    bacon: document.getElementById('fotoBacon'),
    smash: document.getElementById('fotoSmash'),
    frango: document.getElementById('fotoFrango')
  };
  var textos = document.querySelectorAll('.texto');
  var pontos = document.querySelectorAll('#pontos span');

  var atos = [
    { palavra: 'CLASSIC', foto: 'classico', fundo: [23, 16, 12] },
    { palavra: 'BACON', foto: 'bacon', fundo: [34, 18, 11] },
    { palavra: 'SMASH', foto: 'smash', fundo: [40, 21, 13] },
    { palavra: 'CRISPY', foto: 'frango', fundo: [36, 24, 12] },
    { palavra: 'EMBER', foto: 'smash', fundo: [24, 15, 10] }
  ];

  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function faixa(p, a, b) { return clamp((p - a) / (b - a)); }
  function suave(t) { return t * t * (3 - 2 * t); }
  function mistura(a, b, t) { return a + (b - a) * t; }

  var alvo = 0, atual = 0;
  function medir() {
    var r = historia.getBoundingClientRect();
    alvo = clamp(-r.top / (historia.offsetHeight - window.innerHeight));
  }
  window.addEventListener('scroll', medir, { passive: true });
  window.addEventListener('resize', medir);
  medir(); atual = alvo;

  var atoAtual = -1;
  function desenhar(p) {
    var pos = p * (atos.length - 1);          // 0..4
    var i = Math.min(atos.length - 2, Math.floor(pos));
    var t = suave(pos - i);                    // transição entre atos

    // fundo muda de tom entre atos
    var f1 = atos[i].fundo, f2 = atos[i + 1].fundo;
    palco.style.background =
      'radial-gradient(ellipse 85% 60% at 50% 42%, rgb(' +
      Math.round(mistura(f1[0] + 26, f2[0] + 26, t)) + ',' +
      Math.round(mistura(f1[1] + 14, f2[1] + 14, t)) + ',' +
      Math.round(mistura(f1[2] + 8, f2[2] + 8, t)) + ') 0%, rgb(' +
      Math.round(mistura(f1[0], f2[0], t)) + ',' +
      Math.round(mistura(f1[1], f2[1], t)) + ',' +
      Math.round(mistura(f1[2], f2[2], t)) + ') 72%)';

    // palavra gigante de fundo
    var atoPerto = Math.round(pos);
    if (atoPerto !== atoAtual) {
      atoAtual = atoPerto;
      palavra.textContent = atos[atoPerto].palavra;
      pontos.forEach(function (pt, k) { pt.classList.toggle('ativo', k === atoPerto); });
    }
    var dist = Math.abs(pos - atoPerto);
    palavra.style.opacity = 1 - dist * 1.4;
    palavra.style.transform = 'translateX(' + ((pos - atoPerto) * -70) + 'px) scale(' + (1 + dist * 0.06) + ')';

    // fotos: crossfade com escala e leve rotação
    var visiveis = {};
    visiveis[atos[i].foto] = 1 - t;
    visiveis[atos[i + 1].foto] = Math.max(visiveis[atos[i + 1].foto] || 0, t);
    Object.keys(fotos).forEach(function (nome) {
      var op = visiveis[nome] || 0;
      var escala = 0.94 + 0.06 * op;
      var giro = (1 - op) * 6;
      var sobe = (1 - op) * 36 - pos * 6;
      fotos[nome].style.opacity = op;
      fotos[nome].style.transform =
        'translateY(' + sobe + 'px) scale(' + escala + ') rotate(' + giro + 'deg)';
    });

    // textos de cada ato
    textos.forEach(function (el, k) {
      var d = pos - k;
      var op = clamp(1 - Math.abs(d) * 1.9);
      el.style.opacity = op;
      el.style.transform = 'translateY(' + (d * -34) + 'px)';
      el.style.pointerEvents = (k === 4 && op > 0.7) ? 'auto' : 'none';
    });
  }

  (function loop() {
    atual += (alvo - atual) * 0.075;
    if (Math.abs(alvo - atual) < 0.0004) atual = alvo;
    desenhar(atual);
    requestAnimationFrame(loop);
  })();
})();

// ===== Menu =====
(function () {
  var itens = [
    { nome: 'The Classic', desc: 'Smashed beef, cheddar, house sauce, brioche.', preco: 14 },
    { nome: 'Candied Bacon', desc: 'Brown-sugar bacon, double cheddar, pickles.', preco: 17 },
    { nome: 'Double Smash', desc: 'Two patties, American cheese, secret ember sauce.', preco: 18 },
    { nome: 'Crispy Chicken', desc: 'Buttermilk-fried, hot honey, cool slaw.', preco: 15 },
    { nome: 'Ember Veggie', desc: 'Black bean & mushroom patty, smoked paprika aioli.', preco: 13 },
    { nome: 'Truffle Melt', desc: 'Swiss, truffle mayo, caramelized onions, sourdough.', preco: 17 }
  ];
  var lista = document.getElementById('listaSabores');
  itens.forEach(function (s) {
    var linha = document.createElement('article');
    linha.className = 'sabor';
    linha.innerHTML = '<h3>' + s.nome + '</h3><p>' + s.desc + '</p>' +
      '<span class="preco">$' + s.preco + '</span>' +
      '<a href="tel:+15550101234">order →</a>';
    lista.appendChild(linha);
  });
})();

// ===== Build yours =====
(function () {
  var escolha = { bun: 'Brioche', patty: 'Single smash', extra: 'Candied bacon' };
  var qtd = 1, PRECO = 16;
  var resumo = document.getElementById('resumoTexto');
  var precoEl = document.getElementById('resumoPreco');
  var btn = document.getElementById('btnMonte');
  function atualizar() {
    resumo.textContent = escolha.patty + ' on a ' + escolha.bun.toLowerCase() +
      ' bun, with ' + escolha.extra.toLowerCase() + '.';
    var total = PRECO * qtd;
    precoEl.textContent = '$' + total + (qtd > 1 ? ' · ' + qtd + ' burgers' : '');
    var msg = 'Hi EMBER! My burger: ' + escolha.patty.toLowerCase() + ', ' +
      escolha.bun.toLowerCase() + ' bun, extra ' + escolha.extra.toLowerCase() +
      '. Quantity: ' + qtd + ' — total $' + total;
    btn.href = 'sms:+15550101234?&body=' + encodeURIComponent(msg);
    document.getElementById('qtdValor').textContent = qtd;
  }
  document.querySelectorAll('.chips').forEach(function (grupo) {
    grupo.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      grupo.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('ativo'); });
      chip.classList.add('ativo');
      escolha[grupo.dataset.grupo] = chip.dataset.valor;
      atualizar();
    });
  });
  document.getElementById('qtdMais').addEventListener('click', function () { if (qtd < 30) qtd++; atualizar(); });
  document.getElementById('qtdMenos').addEventListener('click', function () { if (qtd > 1) qtd--; atualizar(); });
  atualizar();
})();
