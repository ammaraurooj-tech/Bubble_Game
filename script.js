 let timer = 60;
 let score = 0;
 let randomNo = 0;


function increaseScore() {
    score += 10;
    document.getElementById("increaseScore").textContent = score
}


function getHit() {
    randomNo =  Math.floor(Math.random()*10);
   document.getElementById("getNewHit").innerText = randomNo;

}


//Function that makes bubble
function makeBubble() {
    let  clutter  = '';

for (let i = 1; i <= 169; i++) {
    let rn = Math.floor(Math.random()*10);
clutter +=  ` <div class="bubble">${rn}</div>`;


}  
document.querySelector(".pbottom").innerHTML = clutter;

    
}

function runTimer(){
     let timeInt = setInterval(() => {
        if(timer>0){
            timer--;
            document.querySelector("#setTime").textContent = timer;
        }
        else{
            clearInterval(timeInt);
            document.querySelector(".pbottom").innerHTML = `<h1>Game Over </h1>`;
        }
     }, 1000);
}

document.querySelector(".pbottom").addEventListener("click", (details)=> {
    let clickNumber = Number(details.target.textContent);
    if (clickNumber === randomNo) {
        
        increaseScore();
        makeBubble();
        getHit();
        
    }

})


getHit();
runTimer();
makeBubble();

