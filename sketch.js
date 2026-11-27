/* DN3008 Generative Art, Ashley Hi 2026
 * Week 7 - Cybernetics & Emergence
 * Steersman
 */

// Stance: Conversation (after Pask): The work follows your mouse, but gets bored if you keep moving the same way
let recent = [];
let attention = 1;

// How different is the mouse movement right now from the last 1.5 seconds?
function novelty() {
  const speed = dist(mouseX, mouseY, pmouseX, pmouseY);
  recent.push(speed);
  if (recent.length > 90) recent.shift();
  const avg = recent.reduce((s, v) => s + v, 0) / recent.length;
  return constrain(abs(speed - avg) / 20, 0, 1);   // 0 = same as usual, 1 = surprising
}
let gain = 1; // how strongly the reading of the previous trail guides the dot, how tightly the circle is drawn
let agents = [];

function setup() {
  createCanvas(600, 600);
  pixelDensity(1);
  background(20);
  for (let i = 0; i < 200; i++) {
    agents.push({ x: random(width), y: random(height), a: random(TWO_PI) });
  }
}

function draw() {
  const reading = sense(); // 1. Read back something the system produced
  update(reading); // 2. Let that reading change what happens next
  render(); // 3. Draw it
}

function sense() {
  // How bright is the canvas under each agent?
  // reads how bright the canvas is under each dot. The dots are reading the trails they drew themselves. That is the feedback loop.
  loadPixels(); //loads the canvas' current pixel information into pixels[]
  return agents.map((a) => pixels[4 * (floor(a.y) * width + floor(a.x))] / 255);
}

function update(reading) {
  agents.forEach((a, i) => {
    a.a += (reading[i] - 0.5) * gain + random(-0.1, 0.1);
    a.x = (a.x + cos(a.a) * 1.5 + width) % width;
    a.y = (a.y + sin(a.a) * 1.5 + height) % height;
  });
}

function render() {
  noStroke();
  fill(20, 8); // Fade – how much the system forgets
  rect(0, 0, width, height);
  fill(240, 170, 50, 60); //changing the alpha value changes the paths of the dots, affects how transparent the previous path is (90 is very intriguing)
  agents.forEach((a) => circle(a.x, a.y, 3));
}
