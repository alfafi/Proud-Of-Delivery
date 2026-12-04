let currentMode = 'fresh'; // 'fresh' (5%), 'frozen' (2%), 'rendering' (0.5%)

const TOLERANSI_MAP = {
  fresh: 5,
  frozen: 2,
  rendering: 0.5
};

function setMode(mode) {
  if (!TOLERANSI_MAP.hasOwnProperty(mode)) return;
  currentMode = mode;

  const switchEl = document.getElementById('modeSwitch');
  switchEl.classList.remove('mode-fresh', 'mode-frozen', 'mode-rendering');
  switchEl.classList.add(`mode-${mode}`);

  document.querySelectorAll('.switch-option').forEach((option) => {
    option.classList.toggle('active', option.dataset.mode === mode);
  });

  hitungSusut();
}

function applyBaseTheme() {
  const body = document.body;
  body.classList.remove('theme-fresh', 'theme-frozen', 'theme-rendering', 'theme-over');
  body.classList.add(`theme-${currentMode}`);
}

function hitungSusut() {
  const awalInput = document.getElementById('beratAwal').value;
  const akhirInput = document.getElementById('beratAkhir').value;

  const hasilSusutKg = document.getElementById('hasilSusutKg');
  const hasilSusutGram = document.getElementById('hasilSusutGram');
  const hasilPersen = document.getElementById('hasilPersen');
  const statusBox = document.getElementById('statusBox');

  if (awalInput === '' || akhirInput === '') {
    applyBaseTheme();
    hasilSusutKg.textContent = '0.00 kg';
    hasilSusutGram.textContent = '0 gram';
    hasilPersen.textContent = '0.00%';
    statusBox.className = 'status-box';
    statusBox.textContent = 'Masukkan berat untuk cek';
    return;
  }

  const awal = parseFloat(awalInput);
  const akhir = parseFloat(akhirInput);

  if (isNaN(awal) || isNaN(akhir) || awal <= 0) {
    applyBaseTheme();
    hasilSusutKg.textContent = '0.00 kg';
    hasilSusutGram.textContent = '0 gram';
    hasilPersen.textContent = '0.00%';
    statusBox.className = 'status-box';
    statusBox.textContent = 'Berat awal harus > 0';
    return;
  }

  const susutKg = awal - akhir;
  const susutGram = susutKg * 1000;
  const persen = (susutKg / awal) * 100;

  const batasToleransi = TOLERANSI_MAP[currentMode];

  hasilSusutKg.textContent = `${susutKg.toFixed(2)} kg`;
  hasilSusutGram.textContent = `${Math.round(susutGram).toLocaleString('id-ID')} gram`;
  hasilPersen.textContent = `${persen.toFixed(2)}%`;

  const isOver = Number(persen.toFixed(6)) > batasToleransi;

  if (susutKg < 0) {
    applyBaseTheme();
    statusBox.className = 'status-box status-safe';
    statusBox.textContent = 'TIDAK OVERTELARANCE (Berat Bertambah)';
  } else if (isOver) {
    document.body.classList.remove('theme-fresh', 'theme-frozen', 'theme-rendering');
    document.body.classList.add('theme-over');
    statusBox.className = 'status-box';
    statusBox.textContent = 'OVERTELARANCE';
  } else {
    applyBaseTheme();
    statusBox.className = 'status-box status-safe';
    statusBox.textContent = 'TIDAK OVERTELARANCE';
  }
}

function resetForm() {
  document.getElementById('beratAwal').value = '';
  document.getElementById('beratAkhir').value = '';
  applyBaseTheme();
  hitungSusut();
  document.getElementById('beratAwal').focus();
}
