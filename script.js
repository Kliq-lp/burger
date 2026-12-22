// ===== Revelar ao rolar (página fluindo, nada preso) =====
(function () {
  var els = document.querySelectorAll('.revela');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('visivel'); });
    return;
  }
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('visivel'); obs.unobserve(en.target); }
    });
  }, { threshold: 0.18 });
  els.forEach(function (e) { obs.observe(e); });
})();

// ===== Build yours (sem preço) =====
(function () {
  var escolha = { bun: 'Brioche', patty: 'Single smash', extra: 'Candied bacon' };
  var qtd = 1;
  var resumo = document.getElementById('resumoTexto');
  var btn = document.getElementById('btnMonte');
  function atualizar() {
    resumo.textContent = escolha.patty + ' on a ' + escolha.bun.toLowerCase() +
      ' bun, with ' + escolha.extra.toLowerCase() + (qtd > 1 ? ' — ' + qtd + ' burgers.' : '.');
    var msg = 'Hi EMBER! My burger: ' + escolha.patty.toLowerCase() + ', ' +
      escolha.bun.toLowerCase() + ' bun, extra ' + escolha.extra.toLowerCase() +
      '. Quantity: ' + qtd;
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
