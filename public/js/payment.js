// Load cart summary
const cart = JSON.parse(localStorage.getItem('mf_cart') || '[]');
let total = 0;

const summaryItems = document.getElementById('summaryItems');
if (cart.length === 0) {
  summaryItems.innerHTML = '<p style="color:var(--text-light);font-size:0.85rem">No items in cart</p>';
} else {
  summaryItems.innerHTML = cart.map(item => {
    total += item.price;
    return `<div class="order-row"><span>${item.name}</span><span>₹${item.price}</span></div>`;
  }).join('');
}
document.getElementById('summaryTotal').textContent = '₹' + total;

// Format card number
function formatCard(input) {
  let val = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = val.replace(/(.{4})/g, '$1 ').trim();
  const preview = val.padEnd(16, '•');
  document.getElementById('previewNumber').textContent =
    preview.substring(0,4) + ' ' + preview.substring(4,8) + ' ' + preview.substring(8,12) + ' ' + preview.substring(12,16);
}

function formatExpiry(input) {
  let val = input.value.replace(/\D/g, '').substring(0, 4);
  if (val.length >= 2) val = val.substring(0,2) + '/' + val.substring(2);
  input.value = val;
  document.getElementById('previewExpiry').textContent = val || 'MM/YY';
}

async function doPayment() {
  const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
  const cardName = document.getElementById('cardName').value.trim();
  const expiry = document.getElementById('expiry').value;
  const cvv = document.getElementById('cvv').value;
  const btn = document.getElementById('payBtn');
  const msg = document.getElementById('payMsg');
  msg.className = 'msg';

  if (!cardNumber || !cardName || !expiry || !cvv) {
    msg.textContent = 'Please fill all card details.';
    msg.className = 'msg error';
    return;
  }
  if (cardNumber.length < 16) {
    msg.textContent = 'Enter a valid 16-digit card number.';
    msg.className = 'msg error';
    return;
  }
  if (cvv.length < 3) {
    msg.textContent = 'Enter a valid 3-digit CVV.';
    msg.className = 'msg error';
    return;
  }

  btn.disabled = true;
  btn.textContent = '⏳ Processing Payment...';

  try {
    const res = await fetch('/api/payment/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cardNumber, cardName, expiry, cvv, amount: total, items: cart })
    });
    const data = await res.json();

    if (data.success) {
      document.getElementById('paymentForm').style.display = 'none';
      document.getElementById('successOverlay').style.display = 'block';
      document.getElementById('txnId').textContent = 'Transaction ID: ' + data.transactionId;
      localStorage.removeItem('mf_cart');
    } else {
      msg.textContent = data.message || 'Payment failed';
      msg.className = 'msg error';
      btn.disabled = false;
      btn.textContent = 'Pay Now';
    }
  } catch {
    msg.textContent = 'Server error. Try again.';
    msg.className = 'msg error';
    btn.disabled = false;
    btn.textContent = 'Pay Now';
  }
}