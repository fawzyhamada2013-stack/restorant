const canvas=document.getElementById("gameCanvas");
const ctx=canvas.getContext("2d");

canvas.width=1600;
canvas.height=900;

const startBtn=document.getElementById("startBtn");
const startScreen=document.getElementById("startScreen");

const moneyText=document.getElementById("money");
const ratingText=document.getElementById("rating");
const customersText=document.getElementById("customers");
const dayText=document.getElementById("day");
const timeText=document.getElementById("time");

const customerWindow=document.getElementById("customerWindow");
const customerName=document.getElementById("customerName");
const customerOrder=document.getElementById("customerOrder");
const customerPatience=document.getElementById("customerPatience");

const keys={};

const chef={
x:800,
y:450,
speed:4
};

let money=1000;
let rating=5;
let day=1;
let hour=8;
let minute=0;

const names=[
"محمد","أحمد","علي","سارة","ريم","يوسف",
"نور","ملك","خالد","مريم"
];

const foods=[
"🍔 برجر",
"🍕 بيتزا",
"🍟 بطاطس",
"🥤 مشروب"
];

const customers=[];

for(let i=0;i<8;i++){

customers.push({

x:Math.random()*1400+100,
y:Math.random()*700+100,
name:names[Math.floor(Math.random()*names.length)],
order:foods[Math.floor(Math.random()*foods.length)],
patience:100

});

}

customersText.textContent=customers.length;

document.addEventListener("keydown",e=>{
keys[e.key.toLowerCase()]=true;
});

document.addEventListener("keyup",e=>{
keys[e.key.toLowerCase()]=false;
});

startBtn.onclick=()=>{
startScreen.style.display="none";
};

canvas.onclick=e=>{

const rect=canvas.getBoundingClientRect();

const mx=(e.clientX-rect.left)*(1600/canvas.clientWidth);
const my=(e.clientY-rect.top)*(900/canvas.clientHeight);

customers.forEach(c=>{

if(Math.abs(mx-c.x)<20&&Math.abs(my-c.y)<35){

customerName.textContent=c.name;
customerOrder.textContent=c.order;
customerPatience.textContent=Math.floor(c.patience)+"%";

customerWindow.style.display="block";

}

});

};

document.getElementById("closeCustomer").onclick=()=>{
customerWindow.style.display="none";
};

document.getElementById("serveFood").onclick=()=>{

money+=100;

moneyText.textContent=money;

};

setInterval(()=>{

minute++;

if(minute>=60){

minute=0;
hour++;

}

if(hour>=24){

hour=0;
day++;

}

timeText.textContent=
String(hour).padStart(2,"0")+":"+
String(minute).padStart(2,"0");

dayText.textContent=day;

},1000);

function update(){

if(keys["w"]||keys["arrowup"])chef.y-=chef.speed;
if(keys["s"]||keys["arrowdown"])chef.y+=chef.speed;
if(keys["a"]||keys["arrowleft"])chef.x-=chef.speed;
if(keys["d"]||keys["arrowright"])chef.x+=chef.speed;

chef.x=Math.max(20,Math.min(1580,chef.x));
chef.y=Math.max(20,Math.min(880,chef.y));

customers.forEach(c=>{

c.patience-=0.02;

if(c.patience<0){

c.patience=0;

rating=Math.max(1,rating-1);

ratingText.textContent=rating;

}

});

}

function human(x,y,color){

ctx.fillStyle=color;

ctx.beginPath();
ctx.arc(x,y-18,10,0,Math.PI*2);
ctx.fill();

ctx.fillRect(x-6,y-8,12,24);

ctx.fillRect(x-14,y-6,8,18);
ctx.fillRect(x+6,y-6,8,18);

ctx.fillRect(x-5,y+16,4,18);
ctx.fillRect(x+1,y+16,4,18);

}

function draw(){

ctx.fillStyle="#e8f5e9";
ctx.fillRect(0,0,1600,900);

ctx.fillStyle="#d7ccc8";

for(let i=0;i<6;i++){

ctx.fillRect(180+i*220,150,80,80);

}

human(chef.x,chef.y,"#1565c0");

customers.forEach(c=>{

human(c.x,c.y,"#ef5350");

});

}

function loop(){

update();
draw();

requestAnimationFrame(loop);

}

loop();