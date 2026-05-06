const hourE1=document.getElementById("hour"); 
const minuteE1=document.getElementById("minutes");
const secondE1=document.getElementById("seconds");
const ampmE1=document.getElementById("ampm");
const dayE1=document.getElementById("day");
const dateE1=document.getElementById("date");
const monthE1=document.getElementById("month");
const yearE1=document.getElementById("year");


function updateClock(){
    let h=new Date().getHours();
    let m=new Date().getMinutes();
    let s=new Date().getSeconds();
    let d=new Date().getDay()
    let M=new Date().getMonth()
    let y = new Date().getFullYear()
    let D=new Date().getDate()
    let ampm="AM";
    if(d==0){
        d="SUN";
    }else if(d==1){
        d="MON";
    }else if(d==2){
        d="TUE";
    }else if(d==3){
        d="WED";
    }else if(d==4){
        d="THU";
    }else if(d==5){
        d="FRI"
    }else{
        d="SAT";
    }
    if(h>12){
        h=h-12;
        ampm="PM";

    }
    hourE1.innerText=h;
    minuteE1.innerText=m;
    secondE1.innerText=s;
    ampmE1.innerText=ampm;
    dayE1.innerText=d;
    monthE1.innerText=M;
    yearE1.innerText=y;
    dateE1.innerText=D;
    setTimeout(()=>{
        updateClock();

    },1000)
}
updateClock();