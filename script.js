const gameBoard = (function(){
    let board=['','','','','','','','',''];
    
    return{
        getBoard:function(){
            return board;
        },
        placeMarker:function(index,mark){
            if(board[index]==''){
                board[index]=mark;
            }else{
                console.log("You cant Mark over another");
            };
        },
    };
})();

function createPlayer(name,marker){
    return{
        name,marker
    };
};

const player1 = createPlayer('player1','X');
const player2 = createPlayer('player2','O');

const gameController = (function(){
    let activePlayer = player1;

    const winningConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6]             // Diagonals
    ];

    const togglePlayer = function(){
            if(activePlayer===player1){
                activePlayer=player2;
            }else{
                activePlayer=player1;
            };
        };
    const checkWin = function(){
        let boardNow = gameBoard.getBoard();
        for(let i=0;i<winningConditions.length;i++){
            const condition = winningConditions[i];
            const a = condition[0];
            const b = condition[1];
            const c = condition[2];
            if(boardNow[a]!='' && boardNow[a] === boardNow[b] && boardNow[c] === boardNow[b]){
                const screen = document.querySelector('.screen');
                screen.textContent = `Game end, winner is ${activePlayer.name}!`;
            }
        }
        };

    const playRound =function(ind){
            gameBoard.placeMarker(ind,activePlayer.marker);
            checkWin();
            togglePlayer();
        };
    return{
        playRound,
        getActivePlayer:function(){return activePlayer;}
    };
})();

const displayController = (function(){
    const boardContainer = document.getElementById('board');
    
    const handleCellClick=function(event){
        const clickedIndex = event.target.dataset.index;
        gameController.playRound(clickedIndex);
        renderBoard();
    }

    const renderBoard=function(){
        boardContainer.innerHTML='';
        const currentBoard=gameBoard.getBoard();
        for(let i=0;i<currentBoard.length;i++){
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.index=i;
            cell.textContent=currentBoard[i];
            cell.addEventListener('click',handleCellClick);
            boardContainer.appendChild(cell);
        };
    };
    return{
        renderBoard
    };
})();

displayController.renderBoard();