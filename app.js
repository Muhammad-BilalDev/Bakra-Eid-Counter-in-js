let today = new Date();

let eidDate = new Date("May 27, 2026");

let time =  eidDate - today;

const days = Math.floor(time / (1000 * 60 * 60 * 24));
const hours = Math.floor((time / (1000 * 60 * 60)) % 24);
const minutes = Math.floor((time / (1000 * 60)) % 60);
const seconds = Math.floor((time / 1000) % 60);

document.write(`Bakra Eid Counter <br><br>
    Days : ${days}
    <br>
     Hours : ${hours} 
     <br> 
     minutes: ${minutes} 
     <br> 
     seconds: ${seconds}
     <br>
      Remaining Days in Bakra Eid `)