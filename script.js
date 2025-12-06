var audio = document.getElementById("video");
audio.onplay = function () {
  updateStage();
};

async function updateStage() {
  await mostrarMensajeConDuracion(
    "estaba pensando mucho si enviarte esto, la verdad no quería abrumarte",
    15140 // ≈ 15.14 s
  );
  await mostrarMensajeConDuracion(
    "pero bueno, por algo elegí esta cancion",
    13340 // ≈ 13.34 s
  );
  await mostrarMensajeConDuracion(
    "aun nos conocemos muy poco, falta mucho aun por saber de nosotros, pero no te das una idea de lo bonito que esta siendo conocer sobre ti",
    19160 // ≈ 19.16 s
  );
  await mostrarMensajeConDuracion(
    "y la verdad, estas ultimas veces donde he creido que perdia la oportunidad de conocerte, fueron momentos donde si me aguite gacho",
    18740 // ≈ 18.74 s
  );
  await mostrarMensajeConDuracion(
    "pero aun asi, aquí estamos aun, hablando, conociéndonos",
    14300 // ≈ 14.30 s
  );
  await mostrarMensajeConDuracion(
    "sabes? yo soy una persona muy sentimental y que le gusta hablar y decir mucho lo que siente y trato de siempre encontrar una manera diferente de expresar el como me siento",
    20260 // ≈ 20.26 s
  );
  await mostrarMensajeConDuracion(
    "y esta vez quise hacerlo con esta cancion",
    12460 // ≈ 12.46 s
  );
  await mostrarMensajeConDuracion(
    "por que, de verdad me arrepentiría mucho de no haberte podido intentar conocerte",
    14680 // ≈ 14.68 s
  );
  await mostrarMensajeConDuracion(
    "tus gustos, tus manias, las cosas que te molestan, las cosas que te hacen feliz",
    14740 // ≈ 14.74 s
  );
  await mostrarMensajeConDuracion(
    "las cosas a la que estas acostumbrada, tus canciones favoritas, las cosas que te dan agruras, tus momentos favoritos del dia, lo que te gusta a hacer",
    18940 // ≈ 18.94 s
  );
  await mostrarMensajeConDuracion(
    "tus peliculas favoritas, tus bebidas favoritas, como cantas cada que una palabra te recuerda a una canción",
    16360 // ≈ 16.36 s
  );
  await mostrarMensajeConDuracion(
    "me alegro mucho que no terminara, por que gracias a eso puedo empezar a conocer todas las cosas que tu quieras mostrarme sobre ti",
    17740 // ≈ 17.74 s
  );
  await mostrarMensajeConDuracion(
    "soy algo menso y distraido, tengo muy mala percepción del tiempo, de algunas cosas que me rodean y son malo leyendo emociones",
    17500 // ≈ 17.50 s
  );
  await mostrarMensajeConDuracion(
    "pero se lo que yo siento, lo que te puedo decir es que estoy muy feliz, por poder hablar contigo, por conocerte y por que tu también quieras conocerme",
    19000 // ≈ 19.00 s
  );
  await mostrarMensajeConDuracion(
    "gracias, por estos días, por esta semana, estoy siendo feliz",
    13600 // ≈ 13.60 s
  );
}


function mostrarMensajeConDuracion(mensaje, duracion) {
  return new Promise((resolve) => {
    escribirMensaje(mensaje); // Mostrar el mensaje

    setTimeout(function () {
      $("#texto").fadeOut("slow", function () {
        // Desvanecer el mensaje hacia arriba al finalizar la duración
        $(this).text("").show(); // Vaciar el contenido del div de texto y mostrarlo
        resolve(); // Resolver la promesa después de que termine la animación de desvanecimiento
      });
    }, duracion);
  });
}

function escribirMensaje(mensaje) {
  $("#texto").text(""); // Vaciar el contenido del div de texto

  var i = 0;
  var intervalo = setInterval(function () {
    $("#texto").append(mensaje.charAt(i)); // Agregar un carácter del mensaje
    i++;
    if (i > mensaje.length) {
      clearInterval(intervalo); // Detener la animación cuando se haya escrito todo el mensaje
    }
  }, 60); // Intervalo de tiempo entre cada carácter (velocidad de escritura)
}

const starsContainer = document.getElementById("stars");
const shootingStarsContainer = document.getElementById("shooting-stars");
const fireworksContainer = document.getElementById("fireworks-container");

let fireworkColorIndex = 0;
const fireworkColors = [
  "white",
  "blue",
  "yellow",
  "red",
  "green",
  "pink",
  "purple",
  "orange",
];

// Crear estrellas fijas
function createStars() {
  const numStars = 200;
  for (let i = 0; i < numStars; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    const size = Math.random() * 2 + 1;
    const xPos = Math.random() * 100;
    const yPos = Math.random() * 100;
    const delay = Math.random() * 1;

    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${xPos}%`;
    star.style.top = `${yPos}%`;
    star.style.animationDelay = `${delay}s`;

    starsContainer.appendChild(star);
  }
}

// Crear estrellas fugaces
function createShootingStar() {
  const shootingStar = document.createElement("div");
  shootingStar.classList.add("shooting-star");

  const startX = Math.random() * window.innerWidth;
  const startY = Math.random() * (window.innerHeight / 2);

  shootingStar.style.left = `${startX}px`;
  shootingStar.style.top = `${startY}px`;

  shootingStarsContainer.appendChild(shootingStar);

  shootingStar.style.animation = `shooting 1s ease-out forwards`;

  setTimeout(() => {
    shootingStar.remove();
  }, 1000);
}

// Crear fuegos artificiales con colores secuenciales
function createFirework() {
  const numParticles = 30;
  const fireworkCenterX = Math.random() * window.innerWidth; // Coordenada X aleatoria
  const fireworkCenterY = Math.random() * window.innerHeight * 0.5; // Coordenada Y aleatoria (parte superior de la pantalla)

  // Seleccionar el color del fuego artificial de forma secuencial
  const fireworkColor = fireworkColors[fireworkColorIndex];
  fireworkColorIndex = (fireworkColorIndex + 1) % fireworkColors.length;

  for (let i = 0; i < numParticles; i++) {
    const firework = document.createElement("div");
    firework.classList.add("firework");

    const angle = (Math.PI * 2 * i) / numParticles;
    const radius = Math.random() * 100 + 50;
    const offsetX = Math.cos(angle) * radius;
    const offsetY = Math.sin(angle) * radius;

    firework.style.setProperty("--x", `${offsetX}px`);
    firework.style.setProperty("--y", `${offsetY}px`);
    firework.style.left = `${fireworkCenterX}px`;
    firework.style.top = `${fireworkCenterY}px`;
    firework.style.backgroundColor = fireworkColor;

    fireworksContainer.appendChild(firework);

    setTimeout(() => firework.remove(), 1000);
  }
}

// Iniciar animaciones
createStars();
setInterval(() => createShootingStar(), 2000 + Math.random() * 3000);
setInterval(() => createFirework(), 2000 + Math.random() * 3000);