(function(){
  var data = document.getElementById('rates-data');
  if(!data) return;
  var rates = JSON.parse(data.textContent);
  var amount = document.getElementById('conv-amount');
  var code = document.getElementById('conv-code');
  var out = document.getElementById('conv-out');
  var dir = document.getElementById('conv-dir');
  function calc(){
    var v = parseFloat(String(amount.value).replace(',', '.'));
    if(isNaN(v)){ out.textContent = '—'; return; }
    var r = rates[code.value];
    if(!r){ out.textContent = '—'; return; }
    var per = r.v / r.n;
    var res = dir.value === 'to_rub' ? v * per : v / per;
    out.textContent = res.toLocaleString('ru-RU', {maximumFractionDigits: 4}) +
      (dir.value === 'to_rub' ? ' \u20BD' : ' ' + code.value);
  }
  amount.addEventListener('input', calc);
  code.addEventListener('change', calc);
  dir.addEventListener('change', calc);
  document.getElementById('conv-swap').addEventListener('click', function(){
    dir.value = dir.value === 'to_rub' ? 'from_rub' : 'to_rub';
    calc();
  });
  calc();
})();
