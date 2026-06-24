(function () {
  const step1 = document.getElementById('step1');
  const step2 = document.getElementById('step2');
  const step3 = document.getElementById('step3');

  const progress1 = document.getElementById('progress1');
  const progress2 = document.getElementById('progress2');
  const progress3 = document.getElementById('progress3');

  const nextStep = document.getElementById('nextStep');
  const backToStep1 = document.getElementById('backToStep1');
  const nextToStep3 = document.getElementById('nextToStep3');
  const backToStep2 = document.getElementById('backToStep2');

  const sampleForm = document.getElementById('sampleForm');
  const sampleIdInput = document.getElementById('sampleId');
  const previewId = document.getElementById('previewId');

  const analyzeBtn = document.getElementById('analyzeBtn');
  const analysisResultEl = document.getElementById('analysisResult');

  const showStep = (n) => {
    // Steps
    [step1, step2, step3].forEach((s) => s && s.classList.add('d-none'));

    if (n === 1 && step1) step1.classList.remove('d-none');
    if (n === 2 && step2) step2.classList.remove('d-none');
    if (n === 3 && step3) step3.classList.remove('d-none');

    // Progress indicators
    [progress1, progress2, progress3].forEach((p) => p && p.classList.remove('active'));
    if (n === 1 && progress1) progress1.classList.add('active');
    if (n === 2 && progress2) progress2.classList.add('active');
    if (n === 3 && progress3) progress3.classList.add('active');
  };

  // Deterministic initial state (don’t rely on d-none because reload can break the detection)
  showStep(1);

  const buildSampleId = () => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const rnd = Math.floor(Math.random() * 900 + 100);
    return `AG-${yyyy}${mm}${dd}-${hh}${min}-${rnd}`;
  };

  const setPreviewAndId = () => {
    if (!sampleIdInput) return;
    if (!sampleIdInput.value) sampleIdInput.value = buildSampleId();
    if (previewId) previewId.textContent = sampleIdInput.value;
  };

  setPreviewAndId();

  const validateStep1 = () => {
    if (!sampleForm) return true;
    // Use browser constraint validation for required inputs in Step 1.
    const step1Required = step1 ? step1.querySelectorAll('[required]') : [];
    let ok = true;
    step1Required.forEach((el) => {
      if (!el.checkValidity()) ok = false;
      el.classList.toggle('is-invalid', !el.checkValidity());
    });
    return ok;
  };

  if (nextStep) {
    nextStep.addEventListener('click', (e) => {
      e.preventDefault();
      if (!validateStep1()) return;
      setPreviewAndId();
      showStep(2);
    });
  }

  if (backToStep1) backToStep1.addEventListener('click', () => showStep(1));
  if (nextToStep3) nextToStep3.addEventListener('click', () => showStep(3));
  if (backToStep2) backToStep2.addEventListener('click', () => showStep(2));

  if (analyzeBtn) {
    analyzeBtn.addEventListener('click', () => {
      const ph = parseFloat(document.getElementById('ph')?.value || '');
      const turbidity = parseFloat(document.getElementById('turbidity')?.value || '');
      const temperature = parseFloat(document.getElementById('temperature')?.value || '');
      const oxygen = parseFloat(document.getElementById('oxygen')?.value || '');
      const tds = parseFloat(document.getElementById('tds')?.value || '');
      const conductivity = parseFloat(document.getElementById('conductivity')?.value || '');
      const nitrate = parseFloat(document.getElementById('nitrate')?.value || '');
      const coliform = document.getElementById('coliform')?.value || '';

      const missing = [];
      if (Number.isNaN(ph)) missing.push('pH');
      if (Number.isNaN(turbidity)) missing.push('Turbidity');
      if (Number.isNaN(temperature)) missing.push('Temperature');
      if (Number.isNaN(oxygen)) missing.push('Dissolved Oxygen');
      if (Number.isNaN(tds)) missing.push('TDS');
      if (Number.isNaN(conductivity)) missing.push('Conductivity');
      if (Number.isNaN(nitrate)) missing.push('Nitrate');
      if (!coliform) missing.push('Coliform');

      if (missing.length) {
        if (analysisResultEl) {
          analysisResultEl.innerHTML = `<div class="alert alert-warning mb-0">Please enter: ${missing.join(', ')}.</div>`;
        }
        return;
      }

      // Simple scoring example (placeholder): You can replace with your real lab logic.
      let score = 0;
      if (ph >= 6.5 && ph <= 8.5) score += 2;
      if (turbidity <= 5) score += 2;
      if (temperature >= 0 && temperature <= 35) score += 1;
      if (oxygen >= 5) score += 1;
      if (tds <= 500) score += 1;
      if (conductivity <= 1000) score += 1;
      if (nitrate <= 50) score += 1;
      if (coliform === 'Not Detected') score += 2;

      let verdict = 'Needs Further Testing';
      let alertClass = 'alert-warning';
      if (score >= 10) {
        verdict = 'Safe for Consumption (Preliminary)';
        alertClass = 'alert-success';
      } else if (score >= 6) {
        verdict = 'Proceed with Caution';
        alertClass = 'alert-info';
      }

      const idText = sampleIdInput?.value ? ` for ${sampleIdInput.value}` : '';
      if (analysisResultEl) {
        analysisResultEl.innerHTML = `
          <div class="alert ${alertClass} mb-0" role="status">
            <strong>Analysis Complete</strong>${idText}: ${verdict}.
          </div>`;
      }

      // ==============================================================
      // Save analysis result into localStorage (waterRecords)
      // ==============================================================
      const source = document.querySelector('#sampleForm select[required]')?.value || 'Unknown Source';

      let waterRecord = {
        sampleId: sampleIdInput?.value || 'UNKNOWN',
        date: new Date().toLocaleDateString(),
        source: source,
        score: score,
        status: score >= 80 ? 'Safe' : 'Unsafe'
      };

      let records = JSON.parse(localStorage.getItem('waterRecords')) || [];

      // Check if sample already exists
      const exists = records.some(item => item.sampleId === waterRecord.sampleId);

      if (!exists) {
        records.push(waterRecord);

        localStorage.setItem(
          'waterRecords',
          JSON.stringify(records)
        );
      }

      // Store latest analyzed sample so results.html can render the same verdict
      localStorage.setItem('latestWaterSample', JSON.stringify({
        score,
        sampleId: waterRecord.sampleId,
        source: waterRecord.source,
        date: waterRecord.date,
        status: waterRecord.status
      }));


      // Optional user feedback
      alert('Sample analysis saved to history!');
    });
  }
})();


