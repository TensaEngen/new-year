// friends.js is loaded before this script

const SEAL_ICONS = {
  spark: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.2l1.9 6.2a2 2 0 0 0 1.3 1.3l6.2 1.9-6.2 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-6.2a2 2 0 0 0-1.3-1.3L2.6 11.6l6.2-1.9a2 2 0 0 0 1.3-1.3L12 2.2z"/>
  </svg>`,
  star: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.4l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.6 6.2 20l1.5-6.5-5-4.4 6.6-.6L12 2.4z"/>
  </svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 20.5l-1.3-1.2C5.6 14.7 2.5 11.9 2.5 8.4 2.5 5.6 4.7 3.5 7.4 3.5c1.6 0 3.2.8 4.6 2.1 1.4-1.3 3-2.1 4.6-2.1 2.7 0 4.9 2.1 4.9 4.9 0 3.5-3.1 6.3-8.2 10.9L12 20.5z"/>
  </svg>`,
  flower: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="12" cy="7" r="3.4"/>
    <circle cx="16.8" cy="10.5" r="3.4"/>
    <circle cx="14.9" cy="16.2" r="3.4"/>
    <circle cx="9.1" cy="16.2" r="3.4"/>
    <circle cx="7.2" cy="10.5" r="3.4"/>
    <circle cx="12" cy="12" r="2.1" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>
  </svg>`,
  tulip: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M11.2 10.2h1.6v8.1c0 .5-.4.9-.8.9s-.8-.4-.8-.9v-8.1z"/>
    <path d="M12 11.2C8.1 11.2 5.2 8.6 4.2 4.2c2.3-.1 4.2.5 5.5 1.8C10.2 4.2 11 3.3 12 2.3c1 1 1.8 1.9 2.3 3.7 1.3-1.3 3.2-1.9 5.5-1.8-1 4.4-3.9 7-7.8 7z"/>
    <path d="M12.4 15.2c2.2-.3 3.8-1.3 5.1-3.2.1 2.5-1.2 4.5-4.8 5.2z"/>
  </svg>`,
  monster: `<svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#70c83a" d="M2.5 20.2 4.4 3.8l5.1 7.1L12 4l2.5 6.9 5.1-7.1 1.9 16.4-3.8-.8-.8-8.1-3 6.2-2-5.1-2 5.1-3-6.2-.8 8.1-3.6.8z"/>
    <path fill="#0b1021" d="M6.2 5.2 8.7 15l-2.2-1.6-.3-8.2zm11.6 0L15.3 15l2.2-1.6.3-8.2z"/>
    <path fill="#70c83a" d="M3.2 19.7 1.4 17.8l2.2-1.1-.4 3zm17.6 0 1.8-1.9-2.2-1.1.4 3z"/>
  </svg>`,
  flame: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.2 2.2c.5 3.1-.8 4.7-2.1 6.2-1.2 1.4-2.4 2.8-2.1 5.1-1.1-1-1.7-2.3-1.6-3.8-1.7 1.7-2.7 3.8-2.4 6.2.4 3.5 3.2 6.1 6.8 6.1 4.1 0 7.2-3.1 7.2-7.2 0-3.5-2-6.4-5.8-9.1.2 2.2-.3 3.7-1.2 4.8.2-2.8-.2-5.1 1.2-8.3z"/>
    <path d="M12.1 12.1c.2 1.7-.7 2.6-1.4 3.5-.7.9-1.2 1.7-.9 3 .3 1.5 1.4 2.5 3 2.5 1.8 0 3.1-1.3 3.1-3.1 0-1.6-.9-3-2.6-4.3.1 1-.2 1.8-.6 2.4.1-1.4-.1-2.5.6-4z" fill="rgba(11,16,33,.42)"/>
  </svg>`,
  cat: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4 4.2 8.6 7.1c1-.5 2.1-.7 3.4-.7s2.4.2 3.4.7L20 4.2l-.8 7c1 1.2 1.5 2.7 1.3 4.3-.3 3.4-3.6 6.3-8.5 6.3s-8.2-2.9-8.5-6.3c-.2-1.6.3-3.1 1.3-4.3L4 4.2z"/>
    <ellipse cx="8.7" cy="12.8" rx="1.2" ry="1.6" fill="rgba(11,16,33,.58)"/>
    <ellipse cx="15.3" cy="12.8" rx="1.2" ry="1.6" fill="rgba(11,16,33,.58)"/>
    <path d="m12 15.1-1.3 1.1 1.3.8 1.3-.8-1.3-1.1z" fill="rgba(11,16,33,.58)"/>
    <path d="M12 17v1.1m0 0c-.7.7-1.5.8-2.2.4m2.2-.4c.7.7 1.5.8 2.2.4" fill="none" stroke="rgba(11,16,33,.58)" stroke-width=".7" stroke-linecap="round"/>
    <path d="M7.5 15.2 2.8 14m4.7 2.3-4.2 1.4m13.2-2.2 4.7-1.4m-4.7 2.3 4.2 1.4" fill="none" stroke="rgba(11,16,33,.58)" stroke-width=".7" stroke-linecap="round"/>
  </svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 1.5c.4 5.3 2.7 7.6 8 8-5.3.4-7.6 2.7-8 8-.4-5.3-2.7-7.6-8-8 5.3-.4 7.6-2.7 8-8z"/>
    <path d="M19 1.5c.1 1.8.9 2.6 2.7 2.7-1.8.1-2.6.9-2.7 2.7-.1-1.8-.9-2.6-2.7-2.7 1.8-.1 2.6-.9 2.7-2.7z"/>
    <path d="M5 16.5c.1 1.8.9 2.6 2.7 2.7-1.8.1-2.6.9-2.7 2.7-.1-1.8-.9-2.6-2.7-2.7 1.8-.1 2.6-.9 2.7-2.7z"/>
  </svg>`
};

const audio = document.getElementById('music');
const envelopeScreen = document.getElementById('envelope-screen');
const letterScreen = document.getElementById('letter-screen');
const envelope = document.getElementById('envelope');
const flapWrap = document.querySelector('.envelope-flap-wrap');
const seal = document.getElementById('wax-seal');
const sealIcon = document.getElementById('seal-icon');
const envelopeTitle = document.getElementById('envelope-title');
const envelopePrompt = document.getElementById('envelope-prompt');
const passcodeForm = document.getElementById('passcode-form');
const passcodeInput = document.getElementById('passcode-input');
const passcodeError = document.getElementById('passcode-error');
const audioToggle = document.getElementById('audio-toggle');
const downloadLetterButton = document.getElementById('download-letter');
const letterCard = document.getElementById('letter-card');
const letterIcon = document.getElementById('letter-icon');
const letterGreeting = document.getElementById('letter-greeting');
const letterOpening = document.getElementById('letter-opening');
const letterPhotoContainer = document.getElementById('letter-photo-container');
const letterPhoto = document.getElementById('letter-photo');
const letterPhotoCaption = document.getElementById('letter-photo-caption');
const letterBody = document.getElementById('letter-body');
const letterSignoff = document.getElementById('letter-signoff');
const closeLetter = document.getElementById('close-letter');

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentFriend = null;
let isUnlocked = false;
let isOpening = false;
let pendingTimers = [];
let audioAvailable = true;

function clearPendingTimers() {
  pendingTimers.forEach(clearTimeout);
  pendingTimers = [];
}

function schedule(fn, delay) {
  const id = setTimeout(() => {
    pendingTimers = pendingTimers.filter(timerId => timerId !== id);
    fn();
  }, delay);
  pendingTimers.push(id);
}

function getUrlPasscode() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('to');
  return raw ? raw.trim().toLowerCase() : '';
}

function findFriendByPasscode(input) {
  const normalized = typeof input === 'string' ? input.trim().toLowerCase() : '';
  if (!normalized) {
    return null;
  }
  const match = Object.keys(friends).find(entryKey => {
    const entry = friends[entryKey];
    return entry && typeof entry.passcode === 'string' && entry.passcode.trim().toLowerCase() === normalized;
  });
  return match ? friends[match] : null;
}

function syncAudioButton() {
  const isPlaying = !audio.paused && !audio.ended;
  const label = isPlaying ? 'Pause music' : 'Play music';
  audioToggle.textContent = label;
  audioToggle.setAttribute('aria-label', label);
  audioToggle.setAttribute('aria-pressed', String(isPlaying));
}

function loadImage(src) {
  return new Promise(resolve => {
    if (!src) {
      resolve(null);
      return;
    }
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

function wrapCanvasText(context, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  words.forEach(word => {
    const testLine = line ? `${line} ${word}` : word;
    if (context.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  });
  if (line) {
    lines.push(line);
  }
  return lines;
}

function drawCanvasIcon(context, iconKey, x, y, size, iconColor) {
  context.save();
  context.translate(x, y);
  context.scale(size / 24, size / 24);
  context.translate(-12, -12);
  context.fillStyle = iconColor || '#26231f';
  context.strokeStyle = iconColor || '#26231f';
  context.lineWidth = 1;
  context.lineCap = 'round';
  context.lineJoin = 'round';

  if (iconKey === 'monster') {
    context.fillStyle = '#70c83a';
    context.fill(new Path2D('M2.5 20.2 4.4 3.8l5.1 7.1L12 4l2.5 6.9 5.1-7.1 1.9 16.4-3.8-.8-.8-8.1-3 6.2-2-5.1-2 5.1-3-6.2-.8 8.1-3.6.8z'));
    context.fillStyle = '#0b1021';
    context.fill(new Path2D('M6.2 5.2 8.7 15l-2.2-1.6-.3-8.2zm11.6 0L15.3 15l2.2-1.6.3-8.2z'));
    context.fillStyle = '#70c83a';
    context.fill(new Path2D('M3.2 19.7 1.4 17.8l2.2-1.1-.4 3zm17.6 0 1.8-1.9-2.2-1.1.4 3z'));
  } else if (iconKey === 'heart') {
    context.fill(new Path2D('M12 20.5l-1.3-1.2C5.6 14.7 2.5 11.9 2.5 8.4 2.5 5.6 4.7 3.5 7.4 3.5c1.6 0 3.2.8 4.6 2.1 1.4-1.3 3-2.1 4.6-2.1 2.7 0 4.9 2.1 4.9 4.9 0 3.5-3.1 6.3-8.2 10.9L12 20.5z'));
  } else if (iconKey === 'star') {
    context.fill(new Path2D('M12 2.4l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.6 6.2 20l1.5-6.5-5-4.4 6.6-.6L12 2.4z'));
  } else if (iconKey === 'flower') {
    context.beginPath();
    context.arc(12, 7, 3.4, 0, Math.PI * 2);
    context.arc(16.8, 10.5, 3.4, 0, Math.PI * 2);
    context.arc(14.9, 16.2, 3.4, 0, Math.PI * 2);
    context.arc(9.1, 16.2, 3.4, 0, Math.PI * 2);
    context.arc(7.2, 10.5, 3.4, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = 'rgba(255,255,255,.45)';
    context.lineWidth = 1;
    context.beginPath();
    context.arc(12, 12, 2.1, 0, Math.PI * 2);
    context.stroke();
  } else if (iconKey === 'tulip') {
    context.fill(new Path2D('M11.2 10.2h1.6v8.1c0 .5-.4.9-.8.9s-.8-.4-.8-.9v-8.1z'));
    context.fill(new Path2D('M12 11.2C8.1 11.2 5.2 8.6 4.2 4.2c2.3-.1 4.2.5 5.5 1.8C10.2 4.2 11 3.3 12 2.3c1 1 1.8 1.9 2.3 3.7 1.3-1.3 3.2-1.9 5.5-1.8-1 4.4-3.9 7-7.8 7z'));
    context.fill(new Path2D('M12.4 15.2c2.2-.3 3.8-1.3 5.1-3.2.1 2.5-1.2 4.5-4.8 5.2z'));
  } else if (iconKey === 'flame') {
    context.fill(new Path2D('M13.2 2.2c.5 3.1-.8 4.7-2.1 6.2-1.2 1.4-2.4 2.8-2.1 5.1-1.1-1-1.7-2.3-1.6-3.8-1.7 1.7-2.7 3.8-2.4 6.2.4 3.5 3.2 6.1 6.8 6.1 4.1 0 7.2-3.1 7.2-7.2 0-3.5-2-6.4-5.8-9.1.2 2.2-.3 3.7-1.2 4.8.2-2.8-.2-5.1 1.2-8.3z'));
    context.fillStyle = 'rgba(11,16,33,.42)';
    context.fill(new Path2D('M12.1 12.1c.2 1.7-.7 2.6-1.4 3.5-.7.9-1.2 1.7-.9 3 .3 1.5 1.4 2.5 3 2.5 1.8 0 3.1-1.3 3.1-3.1 0-1.6-.9-3-2.6-4.3.1 1-.2 1.8-.6 2.4.1-1.4-.1-2.5.6-4z'));
  } else if (iconKey === 'cat') {
    context.fill(new Path2D('M4 4.2 8.6 7.1c1-.5 2.1-.7 3.4-.7s2.4.2 3.4.7L20 4.2l-.8 7c1 1.2 1.5 2.7 1.3 4.3-.3 3.4-3.6 6.3-8.5 6.3s-8.2-2.9-8.5-6.3c-.2-1.6.3-3.1 1.3-4.3L4 4.2z'));
    context.fillStyle = 'rgba(11,16,33,.58)';
    context.beginPath();
    context.ellipse(8.7, 12.8, 1.2, 1.6, 0, 0, Math.PI * 2);
    context.ellipse(15.3, 12.8, 1.2, 1.6, 0, 0, Math.PI * 2);
    context.fill();
    context.fill(new Path2D('m12 15.1-1.3 1.1 1.3.8 1.3-.8-1.3-1.1z'));
    context.strokeStyle = 'rgba(11,16,33,.58)';
    context.lineWidth = .7;
    context.stroke(new Path2D('M12 17v1.1m0 0c-.7.7-1.5.8-2.2.4m2.2-.4c.7.7 1.5.8 2.2.4'));
    context.stroke(new Path2D('M7.5 15.2 2.8 14m4.7 2.3-4.2 1.4m13.2-2.2 4.7-1.4m-4.7 2.3 4.2 1.4'));
  } else if (iconKey === 'sparkles') {
    context.fill(new Path2D('M12 1.5c.4 5.3 2.7 7.6 8 8-5.3.4-7.6 2.7-8 8-.4-5.3-2.7-7.6-8-8 5.3-.4 7.6-2.7 8-8z'));
    context.fill(new Path2D('M19 1.5c.1 1.8.9 2.6 2.7 2.7-1.8.1-2.6.9-2.7 2.7-.1-1.8-.9-2.6-2.7-2.7 1.8-.1 2.6-.9 2.7-2.7z'));
    context.fill(new Path2D('M5 16.5c.1 1.8.9 2.6 2.7 2.7-1.8.1-2.6.9-2.7 2.7-.1-1.8-.9-2.6-2.7-2.7 1.8-.1 2.6-.9 2.7-2.7z'));
  } else {
    context.fill(new Path2D('M12 2.2l1.9 6.2a2 2 0 0 0 1.3 1.3l6.2 1.9-6.2 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-6.2a2 2 0 0 0-1.3-1.3L2.6 11.6l6.2-1.9a2 2 0 0 0 1.3-1.3L12 2.2z'));
  }
  context.restore();
}

async function createLetterImage() {
  if (!currentFriend) {
    return;
  }

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const width = 1200;
  const padding = 96;
  const contentWidth = width - padding * 2;
  const textSize = 34;
  const lineHeight = 56;
  const greeting = typeof currentFriend.greeting === 'string' && currentFriend.greeting.trim()
    ? currentFriend.greeting.trim()
    : `Dear ${currentFriend.name},`;
  const opening = currentFriend.openingLine || '';
  const paragraphs = Array.isArray(currentFriend.paragraphs) ? currentFriend.paragraphs : [];
  const signOff = currentFriend.signOff || '';
  const caption = currentFriend.photoCaption || '';

  context.font = `${textSize}px Georgia`;
  const bodyLines = [];
  paragraphs.forEach(paragraph => {
    bodyLines.push(...wrapCanvasText(context, paragraph, contentWidth));
    bodyLines.push('');
  });
  if (bodyLines.length && bodyLines[bodyLines.length - 1] === '') {
    bodyLines.pop();
  }

  const photo = await loadImage(currentFriend.photo);
  const photoHeight = photo ? 520 : 0;
  const captionHeight = photo && caption ? 52 : 0;
  context.font = '600 38px Georgia';
  const openingLines = wrapCanvasText(context, opening, contentWidth);
  context.font = `${textSize}px Georgia`;
  const signOffLines = wrapCanvasText(context, signOff, contentWidth);
  const height = Math.max(1500, 280 + photoHeight + captionHeight +
    openingLines.length * lineHeight + bodyLines.length * lineHeight +
    signOffLines.length * lineHeight + 260);

  canvas.width = width;
  canvas.height = height;
  context.fillStyle = '#f7f1e3';
  context.fillRect(0, 0, width, height);
  context.fillStyle = '#26231f';
  context.textBaseline = 'top';

  let y = 82;
  drawCanvasIcon(
    context,
    currentFriend.sealIcon || DEFAULT_SEAL_ICON,
    width / 2,
    y + 42,
    84,
    currentFriend.sealIcon === 'monster'
      ? undefined
      : getLetterIconColor(currentFriend.sealColor || DEFAULT_SEAL_COLOR)
  );
  y += 125;

  context.font = '600 54px Georgia';
  context.fillText(greeting, padding, y);
  y += 92;

  context.font = '600 38px Georgia';
  openingLines.forEach(line => {
    context.fillText(line, padding, y);
    y += lineHeight;
  });
  y += 28;

  if (photo) {
    const photoWidth = Math.min(520, contentWidth);
    const photoX = (width - photoWidth) / 2;
    context.save();
    context.translate(photoX + photoWidth / 2, y + photoHeight / 2);
    context.rotate(-0.026);
    context.fillStyle = '#ffffff';
    context.shadowColor = 'rgba(0,0,0,.18)';
    context.shadowBlur = 22;
    context.shadowOffsetY = 10;
    context.fillRect(-photoWidth / 2 - 18, -photoHeight / 2 - 18, photoWidth + 36, photoHeight + 78);
    context.shadowColor = 'transparent';
    context.drawImage(photo, -photoWidth / 2, -photoHeight / 2, photoWidth, photoHeight);
    context.restore();
    y += photoHeight + 82;

    if (caption) {
      context.font = 'italic 30px Georgia';
      context.textAlign = 'center';
      context.fillText(caption, width / 2, y);
      context.textAlign = 'left';
      y += captionHeight;
    }
    y += 24;
  }

  context.font = `${textSize}px Georgia`;
  bodyLines.forEach(line => {
    context.fillText(line, padding, y);
    y += lineHeight;
  });
  y += 40;

  context.font = 'italic 34px Georgia';
  signOffLines.forEach(line => {
    context.fillText(line, padding, y);
    y += lineHeight;
  });
  y += 26;

  context.font = '42px "Segoe Script", cursive';
  context.textAlign = 'right';
  context.fillText('-Imran', width - padding, y);
  context.textAlign = 'left';

  return canvas;
}

async function downloadLetter() {
  const canvas = await createLetterImage();
  if (!canvas) {
    return;
  }
  canvas.toBlob(blob => {
    if (!blob) {
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = (currentFriend.name || 'friend').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    link.href = url;
    link.download = `new-year-2027-${safeName || 'letter'}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
}

function attemptPlayAudio() {
  if (!audioAvailable || !audio.getAttribute('src')) {
    syncAudioButton();
    return;
  }
  try {
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        syncAudioButton();
      });
    }
  } catch {
    syncAudioButton();
  }
}

const DEFAULT_SEAL_COLOR = '#8b1e24';
const DEFAULT_SEAL_ICON = 'spark';
const DARK_ICON_COLOR = '#26231f';
const LIGHT_ICON_COLOR = '#f7f1e3';

function parseHexColor(color) {
  const value = color.trim().toLowerCase();
  const match = value.match(/^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (!match) {
    return null;
  }
  let hex = match[1];
  if (hex.length === 3 || hex.length === 4) {
    hex = hex.split('').map(character => character + character).join('');
  }
  const red = parseInt(hex.slice(0, 2), 16);
  const green = parseInt(hex.slice(2, 4), 16);
  const blue = parseInt(hex.slice(4, 6), 16);
  const alpha = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
  return { red, green, blue, alpha };
}

function getContrastIconColor(color) {
  const parsed = parseHexColor(color || DEFAULT_SEAL_COLOR);
  if (!parsed) {
    return LIGHT_ICON_COLOR;
  }
  const backdrop = { red: 247, green: 241, blue: 227 };
  const red = parsed.red * parsed.alpha + backdrop.red * (1 - parsed.alpha);
  const green = parsed.green * parsed.alpha + backdrop.green * (1 - parsed.alpha);
  const blue = parsed.blue * parsed.alpha + backdrop.blue * (1 - parsed.alpha);
  const luminance = channel => {
    const value = channel / 255;
    return value <= 0.03928
      ? value / 12.92
      : ((value + 0.055) / 1.055) ** 2.4;
  };
  const backgroundLuminance =
    0.2126 * luminance(red) +
    0.7152 * luminance(green) +
    0.0722 * luminance(blue);
  const darkLuminance = 0.0139;
  const lightLuminance = 0.8941;
  const darkContrast = (backgroundLuminance + 0.05) / (darkLuminance + 0.05);
  const lightContrast = (lightLuminance + 0.05) / (backgroundLuminance + 0.05);
  return darkContrast >= lightContrast ? DARK_ICON_COLOR : LIGHT_ICON_COLOR;
}

function getLetterIconColor(color) {
  const contrastColor = getContrastIconColor(color);
  return contrastColor === DARK_ICON_COLOR
    ? DARK_ICON_COLOR
    : color || DEFAULT_SEAL_COLOR;
}

function getDefaultValue(field, fallback) {
  return (friends.default && friends.default[field]) ? friends.default[field] : fallback;
}

function renderFriend(friend) {
  const sealColor = friend.sealColor || getDefaultValue('sealColor', DEFAULT_SEAL_COLOR);
  const sealIconColor = getContrastIconColor(sealColor);
  const letterIconColor = getLetterIconColor(sealColor);
  const iconKey = friend.sealIcon || getDefaultValue('sealIcon', DEFAULT_SEAL_ICON);
  const iconSvg = SEAL_ICONS[iconKey] || SEAL_ICONS[DEFAULT_SEAL_ICON];

  document.documentElement.style.setProperty('--seal-color', sealColor);
  document.documentElement.style.setProperty('--seal-icon-color', sealIconColor);
  document.documentElement.style.setProperty('--letter-icon-color', letterIconColor);
  document.title = friend.header
    ? `${friend.header} — New Year 2027`
    : 'Happy New Year 2027';

  envelopeTitle.textContent = friend.header || 'Happy New Year';
  sealIcon.innerHTML = iconSvg;
  seal.setAttribute('aria-label', `Open ${friend.name}'s envelope`);

  letterIcon.innerHTML = iconSvg;
  const customGreeting = typeof friend.greeting === 'string'
    ? friend.greeting.trim()
    : '';
  letterGreeting.textContent = customGreeting || `Dear ${friend.name},`;
  letterOpening.textContent = friend.openingLine;

  // Handle optional photo
  if (friend.photo) {
    letterPhoto.alt = `Photo of ${friend.name}`;
    letterPhotoContainer.hidden = true;
    letterPhoto.onload = () => {
      letterPhotoContainer.hidden = false;
    };
    letterPhoto.onerror = () => {
      letterPhotoContainer.hidden = true;
    };
    
    if (friend.photoCaption) {
      letterPhotoCaption.textContent = friend.photoCaption;
      letterPhotoCaption.hidden = false;
    } else {
      letterPhotoCaption.textContent = '';
      letterPhotoCaption.hidden = true;
    }
    
    letterPhoto.src = friend.photo;
  } else {
    letterPhotoContainer.hidden = true;
    letterPhoto.onload = null;
    letterPhoto.onerror = null;
    letterPhoto.removeAttribute('src');
    letterPhoto.alt = '';
  }

  letterBody.textContent = '';
  const paragraphs = Array.isArray(friend.paragraphs) ? friend.paragraphs : [];
  paragraphs.forEach(text => {
    const p = document.createElement('p');
    p.textContent = text;
    letterBody.appendChild(p);
  });

  letterSignoff.textContent = friend.signOff;
  

  audioAvailable = Boolean(friend.music);
  if (friend.music) {
    audio.setAttribute('src', friend.music);
  } else {
    audio.removeAttribute('src');
  }
  syncAudioButton();
}

function renderLockedState() {
  isUnlocked = false;
  currentFriend = null;
  document.documentElement.style.setProperty('--seal-color', getDefaultValue('sealColor', DEFAULT_SEAL_COLOR));
  const lockedSealColor = getDefaultValue('sealColor', DEFAULT_SEAL_COLOR);
  document.documentElement.style.setProperty('--seal-icon-color', getContrastIconColor(lockedSealColor));
  document.documentElement.style.setProperty('--letter-icon-color', getLetterIconColor(lockedSealColor));
  document.title = 'For You — New Year 2027';
  envelopeTitle.textContent = 'For You';
  sealIcon.innerHTML = SEAL_ICONS[getDefaultValue('sealIcon', DEFAULT_SEAL_ICON)] || SEAL_ICONS[DEFAULT_SEAL_ICON];
  seal.disabled = true;
  seal.classList.add('locked');
  seal.classList.remove('just-unlocked', 'breaking');
  seal.setAttribute('aria-label', 'Envelope is locked. Enter your codeword to unlock.');
  passcodeForm.hidden = false;
  passcodeForm.classList.remove('fading-out');
  passcodeError.hidden = true;
  passcodeError.textContent = '';
  passcodeInput.removeAttribute('aria-invalid');
  envelopePrompt.hidden = true;
  audioAvailable = false;
  audio.removeAttribute('src');
  syncAudioButton();
}

function showPasscodeError() {
  passcodeError.textContent = "Hmm, that doesn't match an envelope.";
  passcodeError.hidden = false;
  passcodeInput.setAttribute('aria-invalid', 'true');
  passcodeInput.classList.remove('shake');
  if (!reducedMotionQuery.matches) {
    void passcodeInput.offsetWidth;
    passcodeInput.classList.add('shake');
  }
  passcodeInput.focus();
}

function clearPasscodeError() {
  passcodeError.hidden = true;
  passcodeError.textContent = '';
  passcodeInput.removeAttribute('aria-invalid');
}

function finalizeUnlockUi() {
  passcodeForm.hidden = true;
  passcodeForm.classList.remove('fading-out');
  envelopePrompt.hidden = false;
}

function unlockEnvelope(friend, options = {}) {
  const { instant = false } = options;
  currentFriend = friend;
  isUnlocked = true;
  clearPasscodeError();
  renderFriend(friend);

  seal.disabled = false;
  seal.classList.remove('locked', 'just-unlocked');
  if (!instant && !reducedMotionQuery.matches) {
    void seal.offsetWidth;
    seal.classList.add('just-unlocked');
  }

  if (instant || reducedMotionQuery.matches) {
    finalizeUnlockUi();
    return;
  }

  passcodeForm.classList.add('fading-out');
  schedule(() => {
    finalizeUnlockUi();
    if (envelopeScreen.classList.contains('active') && letterScreen.hidden) {
      seal.focus({ preventScroll: true });
    }
  }, 360);
}

function handlePasscodeSubmit(event) {
  event.preventDefault();
  if (isUnlocked) {
    return;
  }
  const matchedFriend = findFriendByPasscode(passcodeInput.value);
  if (matchedFriend) {
    unlockEnvelope(matchedFriend);
  } else {
    showPasscodeError();
  }
}

function showLetterScreen() {
  envelopeScreen.hidden = true;
  envelopeScreen.setAttribute('aria-hidden', 'true');
  envelopeScreen.classList.remove('active', 'fading-out');

  letterScreen.hidden = false;
  letterScreen.setAttribute('aria-hidden', 'false');
  letterScreen.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'auto' });

  void letterCard.offsetWidth;
  letterCard.classList.add('in');
  letterCard.focus({ preventScroll: true });
}

function openEnvelope() {
  if (!isUnlocked || isOpening || !letterScreen.hidden) {
    return;
  }
  isOpening = true;
  clearPendingTimers();
  finalizeUnlockUi();
  attemptPlayAudio();

  if (reducedMotionQuery.matches) {
    flapWrap.classList.add('open');
    seal.classList.add('breaking');
    showLetterScreen();
    isOpening = false;
    return;
  }

  // Seal pops away first, then the flap flips open, then the envelope fades out
  seal.classList.remove('just-unlocked');
  seal.classList.add('breaking');

  schedule(() => {
    flapWrap.classList.add('open');
  }, 260);

  schedule(() => {
    envelope.classList.add('out');
    envelopeScreen.classList.add('fading-out');
  }, 760);

  schedule(() => {
    showLetterScreen();
    isOpening = false;
  }, 1220);
}

function resetEnvelope() {
  clearPendingTimers();
  isOpening = false;
  audio.pause();
  syncAudioButton();

  letterCard.classList.remove('in');
  letterScreen.classList.remove('active');
  letterScreen.hidden = true;
  letterScreen.setAttribute('aria-hidden', 'true');

  seal.classList.remove('breaking', 'just-unlocked');
  flapWrap.classList.remove('open');
  envelope.classList.remove('out');
  envelopeScreen.classList.remove('fading-out');
  envelopeScreen.hidden = false;
  envelopeScreen.setAttribute('aria-hidden', 'false');
  envelopeScreen.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'auto' });
  if (isUnlocked) {
    seal.focus({ preventScroll: true });
  } else {
    passcodeInput.focus({ preventScroll: true });
  }
}

function bindEvents() {
  passcodeForm.addEventListener('submit', handlePasscodeSubmit);
  passcodeInput.addEventListener('input', clearPasscodeError);
  passcodeInput.addEventListener('animationend', (event) => {
    if (event.animationName === 'passcode-shake') {
      passcodeInput.classList.remove('shake');
    }
  });
  seal.addEventListener('animationend', (event) => {
    if (event.animationName === 'seal-unlock-pulse') {
      seal.classList.remove('just-unlocked');
    }
  });
  seal.addEventListener('click', openEnvelope);
  closeLetter.addEventListener('click', resetEnvelope);
  downloadLetterButton.addEventListener('click', downloadLetter);

  audioToggle.addEventListener('click', () => {
    if (audio.paused || audio.ended) {
      attemptPlayAudio();
    } else {
      audio.pause();
    }
  });

  audio.addEventListener('play', syncAudioButton);
  audio.addEventListener('pause', syncAudioButton);
  audio.addEventListener('ended', syncAudioButton);
  audio.addEventListener('error', () => {
    audioAvailable = false;
    syncAudioButton();
  });
}

function init() {
  renderLockedState();
  bindEvents();

  const urlMatch = findFriendByPasscode(getUrlPasscode());
  if (urlMatch) {
    unlockEnvelope(urlMatch, { instant: true });
  }
}

document.addEventListener('DOMContentLoaded', init);