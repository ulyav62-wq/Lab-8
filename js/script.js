/* ============ СЧЁТЧИКИ КОРЗИНЫ И ИЗБРАННОГО ============ */
let cartTotal = 0;
let favTotal = 0;

function addToCart(btn) {
  cartTotal++;
  document.getElementById('cartCount').textContent = cartTotal;

  // Небольшая анимация счётчика
  const badge = document.getElementById('cartCount');
  badge.classList.add('pop');
  setTimeout(() => badge.classList.remove('pop'), 300);

  // Обновляем список в корзине
  const card = btn.closest('.card');
  const name = card.querySelector('.product-name').textContent;
  const price = card.querySelector('.price').textContent;

  const list = document.getElementById('cartList');
  if (cartTotal === 1) list.innerHTML = ''; // убираем «Корзина пуста»
  const item = document.createElement('div');
  item.className = 'd-flex justify-content-between border-bottom py-2';
  item.innerHTML = `<span>${name}</span><span>${price}</span>`;
  list.appendChild(item);
}

function toggleFav(btn) {
  const icon = btn.querySelector('i');
  if (icon.classList.contains('bi-heart')) {
    icon.classList.replace('bi-heart', 'bi-heart-fill');
    favTotal++;
  } else {
    icon.classList.replace('bi-heart-fill', 'bi-heart');
    favTotal--;
  }
  document.getElementById('favCount').textContent = favTotal;
}

/* ============ БЫСТРЫЙ ПРОСМОТР (modal) ============ */
function openQuickView(name, price, old, rating, img) {
  document.getElementById('qvName').textContent = name;
  document.getElementById('qvPrice').textContent = price;
  document.getElementById('qvOld').textContent = old;
  document.getElementById('qvImg').src = img;
  document.getElementById('qvStars').innerHTML = rating;
}

/* ============ ЦЕНА В ФИЛЬТРЕ ============ */
function updatePrice(value) {
  document.getElementById('priceOut').textContent =
    Number(value).toLocaleString('ru-RU') + ' ₽';
}

/* ============ ПОДПИСКА ============ */
function subscribe(event) {
  event.preventDefault();
  document.getElementById('subOk').classList.remove('d-none');
  document.getElementById('subEmail').value = '';
  return false;
}
