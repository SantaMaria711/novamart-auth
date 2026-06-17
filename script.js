function showPage(id, btn) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('visible'));
    document.getElementById('page-' + id).classList.add('visible');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  function togglePw(inputId, btn) {
    const inp = document.getElementById(inputId);
    const isText = inp.type === 'text';
    inp.type = isText ? 'password' : 'text';
    btn.innerHTML = isText
      ? `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`
      : `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
  }

  function checkStrength(pw) {
    const colors = ['#EF4444','#F97316','#EAB308','#10B981'];
    const labels = ['Weak','Fair','Good','Strong'];
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;

    [1,2,3,4].forEach((n, i) => {
      document.getElementById('seg'+n).style.background = i < score ? colors[score-1] : 'var(--border)';
    });

    const lbl = document.getElementById('strength-label');
    lbl.textContent = pw ? (labels[score-1] || 'Too short') : 'Enter a password to see strength';
    lbl.style.color = score > 0 ? colors[score-1] : 'var(--muted)';

    // Animate step dots
    const s1 = document.getElementById('s1');
    const l1 = document.getElementById('l1');
    const s2 = document.getElementById('s2');
    if (score >= 2) {
      s1.className = 'step-dot done'; s1.textContent = '✓';
      l1.className = 'step-line done';
      s2.className = 'step-dot active';
    } else {
      s1.className = 'step-dot active'; s1.textContent = '1';
      l1.className = 'step-line';
      s2.className = 'step-dot idle';
    }
  }