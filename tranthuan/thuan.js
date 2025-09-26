
//<h2 id="colorTitle">Tạo Mã QR & Tải Nhanh</h2>
var colors = [
  "#FF0000", "#FF4000", "#FF8000", "#FFC000", "#FFFF00", "#C0FF00", "#80FF00", "#40FF00",
  "#00FF00", "#00FF40", "#00FF80", "#00FFC0", "#00FFFF", "#00C0FF", "#0080FF", "#0040FF",
  "#0000FF", "#4000FF", "#8000FF", "#C000FF", "#FF00FF", "#FF00C0", "#FF0080", "#FF0040"
];

function rainbowText(id) {
  var container = document.getElementById(id);
  if (!container) return;

  var text = container.innerText;
  container.innerHTML = "";

  // tách chữ thành span
  for (let i = 0; i < text.length; i++) {
    let span = document.createElement("span");
    span.textContent = text[i];
    container.appendChild(span);
  }

  function animateColors() {
    let spans = container.querySelectorAll("span");
    for (let i = 0; i < spans.length; i++) {
      spans[i].style.color = colors[i % colors.length];
    }
    colors.unshift(colors.pop()); // xoay màu
    setTimeout(animateColors, 100);
  }

  animateColors();
}

// Gọi hàm với id tiêu đề
rainbowText("colorTitle");