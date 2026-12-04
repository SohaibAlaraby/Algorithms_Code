function isValidSudoku(board) {
    let SudokuNumbers = Array.from({length:10}, ()=>{
        return {
            row:new Set(),
            col:new Set, 
            square:new Set()
        }
    });
    
    for(let i = 0; i < 9; i++){
        for(let j = 0; j < 9; j++){
            // "." is allowed
            let isNum = board[i][j] !== "." ;
            if(!isNum) continue;
            let numEntry = +board[i][j];
            //must be 1-9
            let isValidNum = (numEntry) >= 1 && (numEntry) <= 9;
            if(!isValidNum) {
                return false};
            //calculate coordinates
            let coords = {
                row : i+1,
                col : j+1,
                square : (Math.floor(j/3) + 1) + Math.floor(i/3) * 3,
            }

            //compare the previous coordinates to the current one 

            let prevCoords = SudokuNumbers[numEntry];
            let isSameRow = prevCoords.row.has(coords.row);
            let isSameCol = prevCoords.col.has(coords.col);
            let isSameSqr = prevCoords.square.has(coords.square);
            if(isSameRow || isSameCol || isSameSqr) return false; 

            prevCoords.row.add(coords.row);
            prevCoords.col.add(coords.col);
            prevCoords.square.add(coords.square);
        }
    }
    return true;
}

let board =
[["1","2",".",".","3",".",".",".","."],
 ["4",".",".","5",".",".",".",".","."],
 [".","9","1",".",".",".",".",".","3"],
 ["5",".",".",".","6",".",".",".","4"],
 [".",".",".","8",".","3",".",".","5"],
 ["7",".",".",".","2",".",".",".","6"],
 [".",".",".",".",".",".","2",".","."],
 [".",".",".","4","1","9",".",".","8"],
 [".",".",".",".","8",".",".","7","9"]];

 console.log(isValidSudoku(board));
