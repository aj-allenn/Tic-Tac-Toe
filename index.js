let cells= document.querySelectorAll(".cell");
let statusBar= document.getElementById("status");
let reBtn=document.getElementById("rBtn");

let currentPlayer='X';
 let gameActive=true;
cells.forEach((cell)=>{
    cell.addEventListener("click",()=>{
        if(cell.textContent=='')
        {
        cell.textContent=currentPlayer;
        currentPlayer=currentPlayer=='X'?'O':'X';
        }
    });




if(checkWinner()){
    statusBar.textContent=`${currentPlayer} wins`;
    gameActive=false;
    return
}

if(isDraw()){
    statusBar.textContent="its a draw";
    gameActive=false;
    return
}

// currentPlayer=currentPlayer=='X'? 'O':'X';
// statusBar.textContent= `player ${currentPlayer} turn`;



reBtn.addEventListener("click",()=>{
    cells.forEach(cell=>cell.textContent='');
    currentPlayer='X';
    gameActive=true;
    statusBar.textContent="Player X's turn"
});

});