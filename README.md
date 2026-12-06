# Ex07 Smiley Drawing using HTML5 Canvas
## Date:06/12/2026
## REG NO:26015785
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sunny Side Canvas</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="poster">
    <header>
      <span class="badge">CANVAS ART</span>
      <h1>Sunny Side</h1>
      <p>A cheerful little drawing made with JavaScript.</p>
    </header>

    <div class="canvas-frame">
      <canvas id="smileCanvas" width="480" height="480">
        Canvas is not supported by this browser.
      </canvas>
    </div>

    <footer>Drawn one shape at a time ☀️</footer>
  </main>
</body>
</html>
```
```
* {
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  margin: 0;
  padding: 24px;
  display: grid;
  place-items: center;
  background: linear-gradient(145deg, #d9f3ef, #e8e3ff);
  color: #263b49;
  font-family: "Trebuchet MS", Arial, sans-serif;
}

.poster {
  width: min(100%, 650px);
  padding: 30px;
  border: 1px solid #ffffff;
  border-radius: 30px;
  background: #ffffffcc;
  box-shadow: 0 24px 60px #354b5920;
  text-align: center;
}

.badge {
  display: inline-block;
  padding: 7px 12px;
  border-radius: 20px;
  background: #e3f5ee;
  color: #348267;
  font-size: 0.75rem;
  font-weight: bold;
  letter-spacing: 0.12em;
}

h1 {
  margin: 12px 0 5px;
  color: #394a88;
  font-size: clamp(2rem, 6vw, 3rem);
}

header p {
  margin: 0 0 24px;
  color: #687984;
}

.canvas-frame {
  width: fit-content;
  max-width: 100%;
  margin: auto;
  padding: 10px;
  border-radius: 24px;
  background: linear-gradient(135deg, #b8e6d2, #c8c5ff);
}

canvas {
  display: block;
  width: min(100%, 480px);
  height: auto;
  border-radius: 18px;
  background: #fffdf7;
}

footer {
  margin-top: 18px;
  color: #71817f;
  font-size: 0.9rem;
}
```
```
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
```


## OUTPUT
![alt text](<screenshot/Screenshot (11).png>)


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
