const statusEl = document.getElementById('status');
const messageEl = document.getElementById('message');
const reloadBtn = document.getElementById('reloadBtn');

async function pedirBienvenida() {
  statusEl.textContent = 'Cargando...';
  messageEl.textContent = '';

  try {
    const res = await fetch('https://proyectohomeoffice.onrender.com/api/bienvenida', {
      method: 'GET'
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    messageEl.textContent = data.message;
    statusEl.textContent = 'Respuesta recibida ✔';
  } catch (err) {
    statusEl.textContent = 'Error al conectar con el backend';
    messageEl.textContent = err.message;
    console.error(err);
  }
}

reloadBtn.addEventListener('click', pedirBienvenida);
pedirBienvenida(); // 页面加载时自动请求一次
