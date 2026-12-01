
// ===============================
// Typing Animation
// ===============================


const words = [
    "Web Developer",
    "Java Programmer",
    "Creative Designer",
    "Problem Solver",
    "Future Technology Professional"
];


let wordIndex = 0;
let charIndex = 0;

const typingElement = document.getElementById("typing");


function typingEffect(){

    if(typingElement){

        if(charIndex < words[wordIndex].length){

            typingElement.innerHTML += 
            words[wordIndex].charAt(charIndex);

            charIndex++;

            setTimeout(typingEffect,100);

        }

        else{

            setTimeout(deleteEffect,1500);

        }

    }

}



function deleteEffect(){

    if(charIndex > 0){

        typingElement.innerHTML =
        words[wordIndex].substring(0,charIndex-1);

        charIndex--;

        setTimeout(deleteEffect,50);

    }

    else{

        wordIndex++;

        if(wordIndex >= words.length){

            wordIndex=0;

        }

        setTimeout(typingEffect,500);

    }

}


typingEffect();







// ===============================
// Particle Background Animation
// ===============================


const canvas = document.createElement("canvas");


canvas.id="particles";


document.body.appendChild(canvas);



const ctx = canvas.getContext("2d");



canvas.style.position="fixed";

canvas.style.top="0";

canvas.style.left="0";

canvas.style.zIndex="-2";





function resizeCanvas(){

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

}


resizeCanvas();


window.addEventListener(
"resize",
resizeCanvas
);





let particles=[];



class Particle{


constructor(){


this.x=Math.random()*canvas.width;

this.y=Math.random()*canvas.height;

this.size=Math.random()*3+1;

this.speedX=(Math.random()-0.5);

this.speedY=(Math.random()-0.5);


}




update(){


this.x += this.speedX;

this.y += this.speedY;



if(this.x<0 || this.x>canvas.width){

this.speedX*=-1;

}



if(this.y<0 || this.y>canvas.height){

this.speedY*=-1;

}


}





draw(){


ctx.beginPath();


ctx.arc(
this.x,
this.y,
this.size,
0,
Math.PI*2
);


ctx.fillStyle="#00eaff";


ctx.fill();



}



}





for(let i=0;i<120;i++){

particles.push(new Particle());

}





function animateParticles(){


ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);



particles.forEach(p=>{


p.update();

p.draw();


});



requestAnimationFrame(
animateParticles
);


}



animateParticles();









// ===============================
// Scroll Reveal Animation
// ===============================


const revealElements =
document.querySelectorAll(
".project-card,.skill-card,.skill-box,.personality-card,.about-container"
);



function reveal(){


revealElements.forEach(element=>{


let position =
element.getBoundingClientRect().top;


let screen =
window.innerHeight - 100;



if(position < screen){


element.style.opacity="1";

element.style.transform=
"translateY(0)";


}


});


}




window.addEventListener(
"scroll",
reveal
);



revealElements.forEach(element=>{


element.style.opacity="0";

element.style.transform=
"translateY(50px)";

element.style.transition=
"0.8s";


});









// ===============================
// Mouse Glow Effect
// ===============================


document.addEventListener(
"mousemove",
(e)=>{


document.body.style.background =

`
radial-gradient(
0px at ${e.clientX}px ${e.clientY}px,
rgba(0,234,255,0.12),
#050816
)
`;



});