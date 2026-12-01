document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    const res = await fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

    let data = {};
    try {
        data = await res.json();
    } catch {}

    if (res.ok) {
        e.target.reset();
        document.getElementById('error').textContent = 'Account created!';
    } else {
        document.getElementById('error').textContent = data.error || `Request failed (${res.status}).`;
    }
});