let score={wins:0,losses: 0,ties: 0};
function game(yourmove){
        let result;
        computerMove=pickcm();
        if(yourmove==='rock'){
            if (computerMove === 'rock') {
                result = 'Tie';
            } else if (computerMove === 'paper') {
                result='You loss';
            } else if (computerMove=== 'scissors') {
                result='You win';
            }
        }
        if(yourmove==='paper'){
            if (computerMove === 'rock') {
            result = 'You win';
            } else if (computerMove === 'paper') {
                result='Tie';
            } else if (computerMove=== 'scissors') {
                result='You loss';
            }
        }
        if(yourmove==='sissor'){
            if (computerMove === 'rock') {
            result = 'You loss';
            } else if (computerMove === 'paper') {
                result='You win';
            } else if (computerMove=== 'scissors') {
                result='Tie';
            }
        }
    if(result==='You win'){
        score.wins+=1;
        //document.getElementById('g').style.color="green";
        document.getElementById('wins').innerHTML=score.wins;
    }else if(result==='You loss'){
        score.losses+=1;
        //document.getElementById('g').style.color="red";
        document.getElementById('losses').innerHTML=score.losses;
    }else if(result==='Tie'){
        score.ties+=1;
        //document.getElementById('g').style.color="orange";
        document.getElementById('ties').innerHTML=score.ties;
    }
        document.getElementById('g').innerHTML=`You picked ${yourmove}. Computer picked ${computerMove}. ${result}.`;
    }
    function pickcm(){
        const randomNumber = Math.random();
        let computerMove='';
        if (randomNumber >=0 && randomNumber < 1/3) {
            computerMove = 'rock';
        } else if (randomNumber >=1/3 && randomNumber < 2/3) {
            computerMove= 'paper'; 
        } else if (randomNumber >= 2/3 && randomNumber < 1) {
            computerMove = 'scissors';
        }
        return computerMove;
    }
function reset(){
    score.wins=0;
    score.losses=0;
    score.ties=0;
    document.getElementById('wins').innerHTML=score.wins;
    document.getElementById('losses').innerHTML=score.losses;
    document.getElementById('ties').innerHTML=score.ties;
}