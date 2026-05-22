let score=0;
let lives=3;

function Addpoints(){
    score ++;
    if (score==5){
  alert("You've reached 5,You Win!")
    }
    document.getElementById("myscore").textContent=`Score:`+score;
    }
    


function Removelives(){
    lives--;
    if (lives==0){
        alert("You've lost")
    }
     document.getElementById("mylives").textContent=`lives:`+lives;
}

function Reset(){
    score=0;
     lives=3;
     document.getElementById("myscore").textContent=`Score:`+score;
         document.getElementById("mylives").textContent=`lives:`+lives;
}