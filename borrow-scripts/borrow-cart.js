const STORAGE_KEY = "libraryCart";

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (_) {}
}

export function getCart() {
  return loadCart();
}

export function addToCart(bookIsbn) {
  const cart = loadCart();
  let matchingItem;

  cart.forEach((item) => {
    if (item.isbn === bookIsbn) {
      matchingItem = item;
    }
  });

  if (matchingItem) {
    matchingItem.quantity += 1;
  } else {
    cart.push({ isbn: bookIsbn, quantity: 1 });
  }

  saveCart(cart);
}

export function removeFromCart(bookIsbn) {
  const cart = loadCart();
  const next = cart.filter((item) => item.isbn !== bookIsbn);
  saveCart(next);
}

export function clearCart() {
  saveCart([]);
}
