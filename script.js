const input = document.getElementById("url");
const sizeSel = document.getElementById("size");
const levelSel = document.getElementById("level");
const formatSel = document.getElementById("format");
const goBtn = document.getElementById("go");
const dlBtn = document.getElementById("dl");
const box = document.getElementById("qrbox");
const out = document.getElementById("out");
const err = document.getElementById("err");

// Tambah https:// otomatis kalau user ketik "contoh.com"
function normalize(text) {
  const t = text.trim();
  const looksLikeDomain = /^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(t);
  const hasScheme = /^[a-z]+:\/\//i.test(t);
  return looksLikeDomain && !hasScheme ? "https://" + t : t;
}

function showError(message) {
  err.textContent = message;
  err.hidden = false;
}

function makeQR() {
  err.hidden = true;
  const text = normalize(input.value);

  if (!text) {
    showError("Isi link dulu.");
    out.hidden = true;
    return;
  }

  const size = parseInt(sizeSel.value, 10);
  box.innerHTML = "";

  try {
    new QRCode(box, {
      text: text,
      width: size,
      height: size,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel[levelSel.value],
    });
    out.hidden = false;
  } catch (e) {
    showError("Teks terlalu panjang untuk dijadikan QR. Coba persingkat linknya.");
    out.hidden = true;
  }
}

function downloadImage() {
  const src = box.querySelector("canvas");
  if (!src) return;

  const format = formatSel.value; // "png" atau "jpeg"

  // Tambah margin putih supaya QR mudah dibaca setelah dicetak
  const pad = Math.round(src.width * 0.1);
  const canvas = document.createElement("canvas");
  canvas.width = src.width + pad * 2;
  canvas.height = src.height + pad * 2;

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(src, pad, pad);

  canvas.toBlob(
    (blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "qrcode." + (format === "jpeg" ? "jpg" : "png");
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
    "image/" + format,
    0.95
  );
}

goBtn.addEventListener("click", makeQR);
dlBtn.addEventListener("click", downloadImage);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") makeQR();
});