const keyboard = document.querySelector('.keyboard');
const error = document.querySelector('#audio-error');
const shortcuts = 'awsedftgyhujk';
const notes = ['C4', 'C sharp 4', 'D4', 'D sharp 4', 'E4', 'F4', 'F sharp 4', 'G4', 'G sharp 4', 'A4', 'A sharp 4', 'B4', 'C5'];

let audio;
async function play(index, key) {
  try {
    audio ??= new AudioContext();
    if (audio.state !== 'running') await audio.resume();
    const start = audio.currentTime;
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.09, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.3);
    gain.connect(audio.destination);
    const tone = audio.createOscillator();
    tone.type = 'triangle';
    tone.frequency.value = 440 * 2 ** ((index - 9) / 12);
    tone.connect(gain);
    tone.onended = () => gain.disconnect();
    tone.start(start);
    tone.stop(start + 1.32);
    key.classList.add('playing');
    setTimeout(() => key.classList.remove('playing'), 180);
    error.textContent = '';
  } catch {
    error.textContent = 'Sound is unavailable. Check your browser’s audio settings and try again.';
  }
}

if ('AudioContext' in window) {
  let whiteKeys = 0;
  notes.forEach((note, index) => {
    const key = document.createElement('button');
    key.type = 'button';
    key.setAttribute('aria-label', 'Play ' + note);
    key.setAttribute('aria-keyshortcuts', shortcuts[index]);
    key.title = note + ' (' + shortcuts[index].toUpperCase() + ')';
    if (note.includes('sharp')) {
      key.className = 'sharp';
      key.style.left = whiteKeys * 12.5 + '%';
    } else {
      whiteKeys++;
      key.textContent = note[0];
    }
    key.addEventListener('click', () => play(index, key));
    keyboard.append(key);
  });
  keyboard.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || event.key.length !== 1) return;
    const index = shortcuts.indexOf(event.key.toLowerCase());
    if (index !== -1) keyboard.children[index].click();
  });
  document.querySelector('#play-help').hidden = false;
  keyboard.hidden = false;
}
