let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector(".resetGame");
let startGame = document.querySelector(".newGame");
let currTurn = "x";
let messageContainer = document.querySelector(".message-container");


let winningStates = [[0,1,2], [3,4,5], [6,7,8], [0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const checkWinner= () => {
    for(pattern of winningStates){
        let a = boxes[pattern[0]].innerText;
        let b = boxes[pattern[1]].innerText;
        let c = boxes[pattern[2]].innerText;
        if(a!="" && b!="" && c!=""){
        if(a === b && b ===c){
            return true;
        }}
    }
}

const resetGame = () =>{
    currTurn = "x";
    boxes.forEach((box)=>{
box.innerText="";
box.disabled=false;
 messageContainer.classList.add("hide");
    }
)}

const disableBoxes = () =>{
    boxes.forEach((box)=>{
        box.disabled = true;
    }
        )
    
}

const enableBoxes = () =>{
    boxes.forEach((box)=>{
        box.disabled = false;
    }
        )
    
}

const displayMessage = (currTurn) =>{
        messageContainer.innerText = currTurn + "is not the winner";
        messageContainer.classList.remove("hide");
}
startGame.addEventListener("click", resetGame)

resetButton.addEventListener("click", resetGame)


boxes.forEach((box)=>
{
    box.addEventListener("click", ()=> 
        {if(currTurn == "x"){
        box.innerText = "x";
        currTurn = "0";
    }
    else{box.innerText = "0";
        currTurn = "x";}if(checkWinner()){
        displayMessage(currTurn);
    }box.disabled = true;}
    )
})


