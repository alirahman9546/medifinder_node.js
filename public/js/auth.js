async function doLogin() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const btn = document.getElementById('loginBtn');
  const msg = document.getElementById('msg');
  msg.className = 'msg';

  if (!email || !password) {
    msg.textContent = 'Please fill all fields.';
    msg.className = 'msg error';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Logging in...';

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (!res.ok) {
      msg.textContent = data.message || 'Login failed';
      msg.className = 'msg error';
    } else {
      localStorage.setItem('mf_token', data.token);
      localStorage.setItem('mf_user', JSON.stringify(data.user));
      msg.textContent = 'Login successful! Redirecting...';
      msg.className = 'msg success';
      setTimeout(() => window.location.href = '/dashboard', 1000);
    }
  } catch {
    msg.textContent = 'Server error. Try again.';
    msg.className = 'msg error';
  }

  btn.disabled = false;
  btn.textContent = 'Login';
}

async function doSignup() {
  const name = document.getElementById('name')?.value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const phone = document.getElementById('phone')?.value.trim();
  const address = document.getElementById('address')?.value.trim();
  const btn = document.getElementById('signupBtn');
  const msg = document.getElementById('msg');
  msg.className = 'msg';

  if (!name || !email || !password) {
    msg.textContent = 'Name, email and password are required.';
    msg.className = 'msg error';
    return;
  }

  if (password.length < 6) {
    msg.textContent = 'Password must be at least 6 characters.';
    msg.className = 'msg error';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Creating account...';

  try {
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, phone, address })
    });
    const data = await res.json();

    if (!res.ok) {
      msg.textContent = data.message || 'Signup failed';
      msg.className = 'msg error';
    } else {
      localStorage.setItem('mf_token', data.token);
      localStorage.setItem('mf_user', JSON.stringify(data.user));
      msg.textContent = 'Account created! Redirecting...';
      msg.className = 'msg success';
      setTimeout(() => window.location.href = '/dashboard', 1000);
    }
  } catch {
    msg.textContent = 'Server error. Try again.';
    msg.className = 'msg error';
  }

  btn.disabled = false;
  btn.textContent = 'Create Account';
}