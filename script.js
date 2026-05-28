let slides=document.querySelectorAll('.slide');
let dots=document.querySelectorAll('.dots span');
let index=0;

function show(i){
slides.forEach(s=>s.classList.remove('active'));
dots.forEach(d=>d.classList.remove('active'));
slides[i].classList.add('active');
dots[i].classList.add('active');
index=i;
}

function mudarSlide(n){
index+=n;
if(index>=slides.length) index=0;
if(index<0) index=slides.length-1;
show(index);
}

function irParaSlide(n){show(n)}

function auto(){
index++;
if(index>=slides.length) index=0;
show(index);
}

show(0);
setInterval(auto,4000);
