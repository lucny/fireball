// Proměnné pro GUI prostředí
let gui;

// Proměnné pro GUI prvky
let angleSlider, powerSlider, bounceSlider, gravitySlider;
let angleLabel, powerLabel, bounceLabel, gravityLabel;

// Proměnné pro herní objekty
let ball;
let ground;

function setup() {
  // Vytvoříme canvas a nastavíme fyzikální svět
  const cnv = createCanvas(800, 600);
  world.gravity.y = 10; // výchozí gravitace

  // GUI vytvoříme nad stejným canvasem
  gui = createGUI("panel", cnv);

  // Úhel
  angleLabel = gui.label('angleLabel', 20, 5, 200, 20).text(`Angle`).opaque();
  angleSlider = gui.slider("angleSlider", 20, 20, 200, 20)
    .limits(0, 90)
    .ticks(9, 1)
    .value(45)
    .setAction(updatePreview);

  // Síla  
  powerLabel = gui.label('powerLabel', 20, 45, 200, 20).text(`Power`).opaque();
  powerSlider = gui.slider("powerSlider", 20, 60, 200, 20)
    .limits(0, 50)
    .value(25)
    .setAction(updatePreview);

  // Pružnost
  bounceLabel = gui.label('bounceLabel', 20, 85, 200, 20).text(`Bounciness`).opaque();
  bounceSlider = gui.slider("bounceSlider", 20, 100, 200, 20)
    .limits(0, 1)
    .value(0.4)
    .setAction(v => {
      updatePreview();
    });

  // Gravitace  
  gravityLabel = gui.label('gravityLabel', 20, 125, 200, 20).text(`Gravity`).opaque();
  gravitySlider = gui.slider("gravitySlider", 20, 140, 200, 20)
    .limits(0, 20)
    .value(10)
    .setAction(v => {
      world.gravity.y = v.value;
      updatePreview();
    });

  // Tlačítko pro vystřelení míče  
  fireButton = gui.button("fireButton", 20, 180, 80, 30)
    .text("Fire!")
    .setAction(fireBall);

  // Ground - podlaha
  ground = new Sprite(width/2, height - 30, width, 40, "static");
  ground.color = "green";
  ground.bounciness = 0.5;

  updatePreview();
}

/* Náhledová pozice míče před vystřelením */
let preview = {x:0, y:0};

function updatePreview() {
  // Vypočítáme pozici náhledu podle úhlu a síly
  let a = radians(angleSlider.value());
  // úhel v radiánech
  let p = powerSlider.value() / 2; 
  // zmenšená hodnota pro náhled
  preview.x = 100 + cos(a) * p * 5;
  // násobíme 5 pro lepší viditelnost
  preview.y = height - 200 - sin(a) * p * 5;
  // aktualizujeme popisky
  angleLabel.text(`Angle: ${nf(angleSlider.value(), 1, 2)}°`);
  powerLabel.text(`Power: ${nf(powerSlider.value(), 1, 2)}`);
  gravityLabel.text(`Gravity: ${nf(gravitySlider.value(), 1, 2)}`);
  bounceLabel.text(`Bounciness: ${nf(bounceSlider.value(), 1, 2)}`);
}

function fireBall() {
  // Získáme hodnoty z posuvníků
  let a = radians(angleSlider.value());
  let p = powerSlider.value();

  // Vytvoříme nový míč a aplikujeme na něj sílu podle nastavení
  ball = new Sprite(100, height - 200, 20);
  // nastavíme vlastnosti míče - pružnost
  ball.bounciness = bounceSlider.value();
  // barva míče
  ball.color = "orange";

  // Apply force
  /* Síla je vektor, který má směr a velikost.
     Směr určuje úhel (a) a velikost určuje hodnota (p).
     V p5.play použijeme metodu applyForce(fx, fy), kde fx a fy jsou složky síly ve směru os x a y.
  */
  let fx = cos(a) * p * 5; // síla ve směru os x
  let fy = -sin(a) * p * 5; // záporná, protože osa y směřuje dolů

  // aplikujeme sílu na míč
  ball.applyForce(fx, fy);
}

function draw() {
  background(220);

  // ukázka trajektorie náhledu
  noFill();
  stroke("red");
  // vykreslíme čáru od výchozí pozice míče k náhledu
  line(100, height - 200, preview.x, preview.y);

  gui.draw(); // canvasGUI vykreslení
}
