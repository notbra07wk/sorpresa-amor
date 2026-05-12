const boton =
document.getElementById("openBtn");

const intro =
document.querySelector(".intro");

const letter =
document.querySelector(".letter");

const music =
document.getElementById("music");

const texto = `

Holi amorrr ❤️

¿Cómo estás?

Espero que súper bien amorrr...

que se siente ser legal? ahr,
bienvenida a la vida adulta mi amorrr, 
a partir de hoy ya sos mi pequeña princesa de
18 añitoss 😭, te vi crecer ahr, bueno omitamos 
burlas por tu nueva edad JAJAJAJA, ya te 
podré hacer bullyng amorrr como me haces a
miii JJSKSJSKAJ. Bueno empecemos con lo bueno...
Me siento muy orgulloso de que comiences esta nueva etapa
de tu vida, 18 alitoss mi vida, poco a poco más viejita ahr,
bueno nada no quiero llorar ahr.

Espero que este 13 de mayo mi princesita pueda disfrutar su día 
tan especial como ella, junto a tu familia y seres queridos 😭❤️, por más
que no pueda estar presente siempre, quiero que sepas que te amo muchisisisimo mi vida,
con todo mi alma, desde el primer dia que nos conocimos 😭, con el tiempo este amor fue
creciendo ❤️ y pensar que te conocí esa vez en cate, cuando tenas 16-17 añitos amorr JAJAJA.

Bueno, dejemos de dar vueltas ahr,
espero que te levantes con todas las ganas de celebrar tu día tan especial junto a tu familia y tus mascotas
Garfiel y Sasha. Muy orgulloso de vos amor, porque por más cosas malas que pasen, seguis siendo la mejor con todos y todas
La verdadera Princesa amorr, siempre linda como persona y más 😍❤️.

 
Hoy, tu gran día, tu nueva etapa donde espero que puedas
vivirla feliz y si me das la oportunidad de formar parte de esta nueva etapa voy a estar muy contento de aceptar.


Gracias por estar a mi lado,
por cada abrazo,
y cada momento juntos.

Te amo muchísimo mi princesita 💖

Felices 18 añitos ❤️

`;

let i = 0;

/* BOTON */

boton.addEventListener("click", () => {

    intro.style.display = "none";

    letter.classList.remove("hidden");

    music.play();

    escribirTexto();

});

/* EFECTO ESCRIBIR */

function escribirTexto(){

    if(i < texto.length){

        document
        .getElementById("typing")
        .innerHTML += texto.charAt(i);

        i++;

        setTimeout(escribirTexto,40);

    }

}

/* CORAZONES */

function createHeart(){

    const heart =
    document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left =
    Math.random() * 100 + "vw";

    heart.style.fontSize =
    (Math.random() * 20 + 10)
    + "px";

    heart.style.animationDuration =
    (Math.random() * 5 + 5)
    + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    },10000);

}

setInterval(createHeart,300);