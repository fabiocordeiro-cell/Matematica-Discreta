'use strict';
/*
 * Jardim de Códigos — trilha ambiente instrumental original (2026).
 * Composição e arranjo disponibilizados para uso livre sob CC0 1.0 Universal.
 * Áudio sintetizado pelo navegador: não há gravações, downloads nem dependências externas.
 */
(() => {
  const toggle = document.getElementById('amb-toggle');
  const slider = document.getElementById('amb-volume');
  const label = document.getElementById('amb-status');
  if (!toggle || !slider || !label) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const CHORDS = [
    [48, 52, 55, 59], [45, 48, 52, 55], [41, 45, 48, 52], [43, 47, 50, 52]
  ];
  const MELODY = [
    [72, null, 76, 79, null, 76, 74, null],
    [72, null, 76, 79, null, 81, 79, null],
    [69, null, 72, 76, null, 72, 69, null],
    [71, null, 74, 76, null, 74, 71, null]
  ];
  const BEAT = 60 / 72 / 2;
  let context = null, master = null, timer = null, nextTime = 0;
  let step = 0, enabled = true, started = false, playing = false;

  function frequency(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }
  function tone(note, at, duration, strength, kind) {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = kind;
    osc.frequency.setValueAtTime(frequency(note), at);
    gain.gain.setValueAtTime(0.00001, at);
    gain.gain.linearRampToValueAtTime(strength, at + (kind === 'sine' ? .85 : .035));
    gain.gain.exponentialRampToValueAtTime(0.00001, at + duration);
    osc.connect(gain).connect(master);
    osc.start(at);
    osc.stop(at + duration + .02);
  }
  function schedule(at, position) {
    const current = position % 128;
    const chordIndex = Math.floor((current % 64) / 16);
    const chord = CHORDS[chordIndex];
    const measureStep = current % 16;
    if (measureStep === 0) {
      chord.forEach((note, index) => tone(note, at, 6.5, index === 0 ? .035 : .025, 'sine'));
    }
    if (current % 2 === 0 && (current % 16) !== 14) {
      const melodyIndex = Math.floor((current % 16) / 2);
      const note = MELODY[chordIndex][melodyIndex];
      if (note != null) {
        const variation = current >= 64 && melodyIndex === 3 ? 2 : 0;
        tone(note + variation, at, 1.65, .062, 'triangle');
        if (melodyIndex === 0 || melodyIndex === 4) tone(note + 12, at, 1.3, .012, 'sine');
      }
    }
  }
  function pump() {
    if (!context || !playing) return;
    while (nextTime < context.currentTime + .45) {
      schedule(nextTime, step);
      nextTime += BEAT;
      step = (step + 1) % 128;
    }
  }
  function updateUI() {
    toggle.textContent = enabled ? '♫ Música: ligada' : '♫ Música: pausada';
    toggle.setAttribute('aria-pressed', String(enabled));
    label.textContent = enabled ? 'Ambiente calmo · CC0' : 'Música pausada';
  }
  async function startMusic() {
    if (!AudioContextClass || !enabled || playing) return;
    try {
      context ||= new AudioContextClass();
      if (!master) {
        master = context.createGain();
        master.connect(context.destination);
      }
      master.gain.setTargetAtTime(Number(slider.value) / 100 * .32, context.currentTime, .05);
      await context.resume();
      playing = true;
      nextTime = context.currentTime + .06;
      pump();
      timer = window.setInterval(pump, 120);
    } catch (_) {
      label.textContent = 'Música indisponível neste navegador';
    }
  }
  function pauseMusic() {
    playing = false;
    if (timer !== null) window.clearInterval(timer);
    timer = null;
    if (master && context) master.gain.setTargetAtTime(0, context.currentTime, .03);
  }
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    if (!enabled) pauseMusic();
    else if (started) void startMusic();
    updateUI();
  });
  slider.addEventListener('input', () => {
    if (context && master && playing) {
      master.gain.setTargetAtTime(Number(slider.value) / 100 * .32, context.currentTime, .04);
    }
  });
  ['start', 'restart'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => {
      started = true;
      if (enabled) void startMusic();
    });
  });
  updateUI();
  window.addEventListener('pagehide', pauseMusic);
})();
