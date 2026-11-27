(function () {
  const M = window.MAZAYA;
  const grid = document.getElementById('grid'), empty = document.getElementById('empty');
  const count = document.getElementById('count'), q = document.getElementById('q');
  const modal = document.getElementById('modal');
  let cat = 'all';
  const catName = id => (M.categories.find(c => c.id === id) || {}).name || '';
  const priceText = p => p > 0 ? p.toLocaleString('ar-YE-u-nu-latn') + ' ' + M.currency : 'السعر عند الطلب';
  // توحيد الحروف العربية لتحسين البحث
  const norm = s => s.toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  const setImg = (el, p) => { el.src = M.imgBase + p.image; el.alt = p.name; el.onerror = () => { el.onerror = null; el.src = M.placeholder; }; };

  function render() {
    const t = norm(q.value.trim());
    const list = M.products.filter(p => (cat === 'all' || p.category === cat) &&
      (!t || norm(p.name + ' ' + p.description + ' ' + catName(p.category)).includes(t)));
    grid.innerHTML = '';
    list.forEach(p => {
      const b = document.createElement('button');
      b.className = 'item'; b.type = 'button';
      const img = document.createElement('img'); img.loading = 'lazy'; setImg(img, p);
      const d = document.createElement('div');
      d.innerHTML = '<small></small><h3></h3><p class="price"></p>';
      d.children[0].textContent = catName(p.category);
      d.children[1].textContent = p.name;
      d.children[2].textContent = priceText(p.price);
      b.append(img, d);
      b.onclick = () => openModal(p);
      grid.appendChild(b);
    });
    empty.hidden = list.length > 0;
    count.textContent = list.length + ' منتج';
  }

  function openModal(p) {
    setImg(document.getElementById('m-img'), p);
    document.getElementById('m-cat').textContent = catName(p.category);
    document.getElementById('m-title').textContent = p.name;
    document.getElementById('m-desc').textContent = p.description;
    document.getElementById('m-price').textContent = priceText(p.price);
    const msg = 'السلام عليكم، أرغب بطلب: ' + p.name;
    document.getElementById('m-order').href = 'https://wa.me/' + M.whatsapp + '?text=' + encodeURIComponent(msg);
    modal.showModal();
  }

  document.getElementById('chips').addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    cat = c.dataset.cat;
    document.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === c));
    render();
  });
  q.addEventListener('input', render);
  document.getElementById('m-close').onclick = () => modal.close();
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  render();
})();
