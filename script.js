const canvas = document.querySelector("#smileCanvas");
const brush = canvas.getContext("2d");

function drawFace() {
  const glow = brush.createRadialGradient(185, 160, 15, 240, 240, 190);
  glow.addColorStop(0, "#fff9ad");
  glow.addColorStop(1, "#ffbd4a");

  brush.beginPath();
  brush.arc(240, 240, 180, 0, Math.PI * 2);
  brush.fillStyle = glow;
  brush.fill();
  brush.lineWidth = 7;
  brush.strokeStyle = "#db9233";
  brush.stroke();
}

function drawEye(x, y) {
  brush.beginPath();
  brush.ellipse(x, y, 17, 23, 0, 0, Math.PI * 2);
  brush.fillStyle = "#34404a";
  brush.fill();

  brush.beginPath();
  brush.arc(x - 5, y - 8, 5, 0, Math.PI * 2);
  brush.fillStyle = "#ffffff";
  brush.fill();
}

function drawNose() {
  brush.beginPath();
  brush.moveTo(240, 222);
  brush.bezierCurveTo(228, 250, 218, 270, 238, 277);
  brush.bezierCurveTo(251, 281, 261, 271, 250, 260);
  brush.strokeStyle = "#bd762c";
  brush.lineWidth = 7;
  brush.lineCap = "round";
  brush.stroke();
}

function drawSmile() {
  brush.beginPath();
  brush.moveTo(155, 300);
  brush.quadraticCurveTo(240, 390, 325, 300);
  brush.strokeStyle = "#75404a";
  brush.lineWidth = 11;
  brush.lineCap = "round";
  brush.stroke();
}

function drawCheek(x, y) {
  brush.beginPath();
  brush.ellipse(x, y, 23, 12, 0, 0, Math.PI * 2);
  brush.fillStyle = "#f18c91";
  brush.globalAlpha = 0.65;
  brush.fill();
  brush.globalAlpha = 1;
}

drawFace();
drawEye(180, 202);
drawEye(300, 202);
drawNose();
drawSmile();
drawCheek(130, 285);
drawCheek(350, 285);