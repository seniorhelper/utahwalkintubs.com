/* Bathroom earthquake checklist for utahwalkintubs.com. Ticks are saved only in this browser. */
(function () {
  var box = document.getElementById('eqTool'); if (!box) { return; }
  var items = box.querySelectorAll('input[data-eq]'), st = document.getElementById('eqStatus'), KEY = 'utwit_eq_v1';
  var saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { saved = {}; }
  function update() {
    var n = 0; items.forEach(function (i) { if (i.checked) { n++; } });
    st.textContent = n === items.length ? 'All ' + n + ' items done. Review the list again each spring.' : n + ' of ' + items.length + ' items done.';
  }
  items.forEach(function (i) {
    i.checked = !!saved[i.id];
    i.addEventListener('change', function () { saved[i.id] = i.checked; try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} update(); });
  });
  document.getElementById('eqPrint').addEventListener('click', function () { window.print(); });
  document.getElementById('eqReset').addEventListener('click', function () {
    items.forEach(function (i) { i.checked = false; }); saved = {}; try { localStorage.removeItem(KEY); } catch (e) {} update(); items[0].focus();
  });
  update();
})();
