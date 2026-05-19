document.addEventListener('DOMContentLoaded', () => {
  const gate = document.getElementById('age-gate');
  if (!gate) return;

  if (sessionStorage.getItem('pgn_age_ok')) {
    gate.style.display = 'none';
    return;
  }

  gate.style.display = 'flex';
  var inner = gate.querySelector('div');
  if (inner) inner.classList.add('modal-animate');

  document.getElementById('age-yes').addEventListener('click', () => {
    sessionStorage.setItem('pgn_age_ok', '1');
    gate.style.opacity = '0';
    gate.style.transition = 'opacity 0.4s ease';
    setTimeout(() => { gate.style.display = 'none'; }, 400);
  });

  document.getElementById('age-no').addEventListener('click', () => {
    document.body.innerHTML = `
      <div style="
        background:#0A0A0A;color:#B8AE9C;
        height:100vh;display:flex;align-items:center;justify-content:center;
        font-family:'Cinzel',serif;font-size:1rem;letter-spacing:0.1em;text-align:center;
        padding:2rem;
      ">
        <div>
          <p style="color:#D4A857;font-size:0.6rem;letter-spacing:0.3em;margin-bottom:1.5rem;">PERGAMINO</p>
          <p>Vuelve cuando estés listo.</p>
        </div>
      </div>`;
  });
});
