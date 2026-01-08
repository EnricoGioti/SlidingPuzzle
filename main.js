const board = {
  sizeX: 4,
  sizeY: 4,
  pieceSize: 100,
}

function swapPieces(domPiece) {
  let piece = domPiece.target;
  
  let empty = document.querySelector("div.empty-square");

  if ((
        Math.abs(parseInt(empty.style.top)-parseInt(piece.style.top))+
        Math.abs(parseInt(empty.style.left)-parseInt(piece.style.left))
      ) / board.pieceSize == 1
    ) {
    let dummyTop = piece.style.top;
    let dummyLeft = piece.style.left;

    piece.style.top = empty.style.top;
    piece.style.left = empty.style.left;

    empty.style.top = dummyTop;
    empty.style.left = dummyLeft;
  }  
}

function alignPieces() {
  let container = document.querySelector("div.square-container");
  for (let i = 0; i <= board.sizeX*board.sizeY-1; i++) {
    let square = container.children[i];
    square.style.top = (board.pieceSize*Math.floor(i/board.sizeX)).toString()+"px";
    square.style.left = (board.pieceSize*(i%board.sizeX)).toString()+"px";    

    square.addEventListener("click",(e) => {swapPieces(e)})
  }
}

function scramblePieces(steps=1000) {
  for (let i = 0; i<steps; i++) {
    document.querySelectorAll("div.number-square")[Math.floor(Math.random()*(board.sizeX*board.sizeY-1))].click()
  }
}

function populateBoard() {
  let container = document.querySelector("div.square-container");  
  container.innerHTML = "";
  
  for (let i = 1; i < board.sizeX * board.sizeY; i++) {
    let newSquare = document.createElement("div");
    newSquare.classList.add("square", "number-square");
    newSquare.innerText = i;

    container.appendChild(newSquare);
  }

  let emptySquare = document.createElement("div")
  emptySquare.classList.add("square", "empty-square");
  container.appendChild(emptySquare);
}

function initGame() { 
  document.documentElement.style.setProperty("--piece-size", (board.pieceSize-2).toString()+"px");
  populateBoard();
  alignPieces();
  scramblePieces()
}