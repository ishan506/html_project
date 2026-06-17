let lastCleanURL = "";

const trackingParams = [
  "utm_source","utm_medium","utm_campaign",
  "gclid","fbclid","ref"
];

function showToast(msg, type="success") {
  const toast = document.getElementById("toast");
  toast.innerText = msg;
  toast.className = "show " + (type==="error"?"toast-error":"toast-success");

  setTimeout(() => toast.className="", 2000);
}

function sanitizeURL() {
  const input = document.getElementById("urlInput").value;
  const box = document.getElementById("urlResult");

  try {
    const url = new URL(input);

    trackingParams.forEach(p => url.searchParams.delete(p));

    lastCleanURL = url.toString();
    box.innerHTML = lastCleanURL;

    showToast("URL Cleaned 🚀");

  } catch {
    box.innerHTML = "Invalid URL";
    showToast("Invalid URL ❌","error");
  }
}

// Copy
function copyURL() {
  if (!lastCleanURL) {
    showToast("Nothing to copy ❌","error");
    return;
  }

  navigator.clipboard.writeText(lastCleanURL);
  showToast("Copied 📋");
}

// Image
function sanitizeImage() {
  const file = document.getElementById("imageInput").files[0];
  const status = document.getElementById("imageStatus");
  const img = document.getElementById("previewImage");
  const link = document.getElementById("downloadLink");

  if (!file) {
    showToast("Select image ❌","error");
    return;
  }

  const reader = new FileReader();

  reader.onload = e => {
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = image.width;
      canvas.height = image.height;

      ctx.drawImage(image,0,0);

      const clean = canvas.toDataURL("image/png");

      img.src = clean;
      img.style.display = "block";

      link.href = clean;
      link.style.display = "inline-block";

      status.innerHTML = "Image cleaned";

      showToast("Metadata Cleared 🧹");
    };

    image.src = e.target.result;
  };

  reader.readAsDataURL(file);
}