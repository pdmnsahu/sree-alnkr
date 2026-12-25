// ============================================
// Cart state lives in localStorage so it survives
// page reloads. Shape: [{ product_id, qty }]
// ============================================

function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find((i) => i.product_id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ product_id: productId, qty });
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  saveCart(getCart().filter((i) => i.product_id !== productId));
}

function updateQty(productId, qty) {
  const cart = getCart();
  const item = cart.find((i) => i.product_id === productId);
  if (item) {
    item.qty = Math.max(1, qty);
    saveCart(cart);
  }
}

function clearCart() {
  localStorage.removeItem('cart');
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if (badge) {
    const count = getCart().reduce((sum, i) => sum + i.qty, 0);
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-block' : 'none';
  }
}

// --- Price calculation: mirrors backend logic so the UI shows the right price.
// The backend recalculates this independently at checkout, so a tampered
// localStorage cart can never change what's actually charged. ---
function calculateUnitPrice(product, rates) {
  const ratePerGram =
    product.metal_type === 'gold' ? rates.gold_rate_per_gram : rates.silver_rate_per_gram;
  const metalCost = ratePerGram * product.weight_grams;
  const beforeGst = metalCost + Number(product.making_charges);
  const gst = beforeGst * (Number(product.gst_percent) / 100);
  return Math.round((beforeGst + gst) * 100) / 100;
}

async function getLatestRates() {
  const { data, error } = await supabaseClient
    .from('gold_rates')
    .select('*')
    .order('rate_date', { ascending: false })
    .limit(1)
    .single();
  if (error) {
    console.error('Could not fetch rates', error);
    return { gold_rate_per_gram: 0, silver_rate_per_gram: 0 };
  }
  return data;
}

document.addEventListener('DOMContentLoaded', updateCartBadge);
