// ==========================
// TARJETAS 3D
// ==========================

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("click",()=>{

card.classList.toggle("flipped");

});

});

// ==========================
// EFECTO BOTONES
// ==========================

const buttons =
document.querySelectorAll(".nav-btn");

buttons.forEach(button=>{

button.addEventListener("click",()=>{

button.style.transform =
"scale(0.95)";

setTimeout(()=>{

button.style.transform="";

},150);

});

});
// ==========================
// PARALLAX
// ==========================

const shapes =
document.querySelectorAll(".shape");

document.addEventListener(
"mousemove",
(e)=>{

const x =
e.clientX /
window.innerWidth;

const y =
e.clientY /
window.innerHeight;

shapes.forEach(
(shape,index)=>{

const speed =
(index+1)*8;

shape.style.transform =
`translate(
${x*speed}px,
${y*speed}px
)`;

});

});
// ==========================
// EFECTO 3D
// ==========================

const glassCard =
document.querySelector(
".glass-card"
);

document.addEventListener(
"mousemove",
(e)=>{

if(!glassCard) return;

const x =
(window.innerWidth/2
-e.clientX)/35;

const y =
(window.innerHeight/2
-e.clientY)/35;

glassCard.style.transform=
`rotateY(${x}deg)
 rotateX(${-y}deg)`;

});
// ==========================
// ENTRADA SUAVE
// ==========================

window.addEventListener(
"load",
()=>{

const card =
document.querySelector(
".glass-card"
);

if(card){

card.style.opacity="0";

card.style.transform=
"translateY(40px) scale(.9)";

setTimeout(()=>{

card.style.transition=
"all 1s ease";

card.style.opacity="1";

card.style.transform=
"translateY(0) scale(1)";

},300);

}

});
// ==========================
// TIMELINE
// ==========================

function mostrarInfo(numero){

document
.querySelectorAll(
".timeline-card"
)
.forEach(card=>{

card.classList.remove(
"active"
);

});

const tarjeta =
document.getElementById(
"info"+numero
);

if(tarjeta){

tarjeta.classList.add(
"active"
);

}

}
// ==========================
// CONTADORES
// ==========================

const counters =
document.querySelectorAll(
".counter"
);

counters.forEach(counter=>{

const updateCounter=()=>{

const target=
+counter.getAttribute(
"data-target"
);

const current=
+counter.innerText;

const increment=
target/60;

if(current<target){

counter.innerText=
Math.ceil(
current+increment
);

setTimeout(
updateCounter,
30
);

}else{

counter.innerText=
target;

}

};

updateCounter();

});
// ==========================
// QUIZ
// ==========================

let score=0;

function checkAnswer(
button,
isCorrect
){

const buttons=
document.querySelectorAll(
".answer-btn"
);

buttons.forEach(btn=>{

btn.disabled=true;

});

if(isCorrect){

button.classList.add(
"correct"
);

score++;

const scoreElement=
document.getElementById(
"score"
);

if(scoreElement){

scoreElement.innerText=
score;

}

const result=
document.getElementById(
"result"
);

if(result){

result.innerText=
"✅ ¡Respuesta correcta!";

}

}else{

button.classList.add(
"incorrect"
);

const result=
document.getElementById(
"result"
);

if(result){

result.innerText=
"❌ Respuesta incorrecta";

}

}

}
// ==========================
// CONSOLA
// ==========================

console.log(
"Presentación cargada correctamente"
);