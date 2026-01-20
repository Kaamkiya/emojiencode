// Based on https://paulbutler.org/2025/smuggling-arbitrary-data-through-an-emoji/
const shouldDecodeAsImage = () => document.querySelector("#decode-assuming-image").checked;

const inputbox = document.querySelector("#input");
const outputbox = document.querySelector("#output");

const encode = () => {
  const text = inputbox.value;
  const bytes = new TextEncoder().encode(text);
  let encoded = "🥔";

  for (const byte of bytes) {
    if (byte < 16) {
      encoded += String.fromCodePoint(0xFE00 + byte);
    } else {
      encoded += String.fromCodePoint(0xE0100 + byte - 16);
    }
  }
  
  outputbox.innerHTML = encoded;
};

const toDecode = document.querySelector("#to-decode");
const decoded = document.querySelector("#decoded");

const decode = () => {
  const encoded = toDecode.value;
  let decodedBytes = [];

  for (const char of encoded) {
    const codePoint = char.codePointAt(0);

    if (codePoint >= 0xfe00 && codePoint <= 0xfe0f) {
      decodedBytes.push(codePoint - 0xfe00);
    } else if (codePoint >= 0xe0100 && codePoint <= 0xe01ef) {
      decodedBytes.push(codePoint - 0xe0100 + 16);
    }
  }

  decoded.value = new TextDecoder().decode(new Uint8Array(decodedBytes));

  if (shouldDecodeAsImage()) {
    const img = document.querySelector("#decoded-image");
    img.src = "data:image/png;base64," + decoded.value;
  }
}

const animate = () => {
  encode();
  decode();

  requestAnimationFrame(animate);
};

animate();

// TODO: Use <img src="data:image/png;base64, to load b64 encoded images
