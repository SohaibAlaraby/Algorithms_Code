function rotate90Anticlockwise(matrix) {
    const n = matrix.length;

    for(let i = 0; i < n ; i++){
        for (let j = i + 1 ; j < n ; j++) {
            let temp = matrix[i][j];
            matrix[i][j] = matrix [j][i];
            matrix[j][i] = temp;
        }
    }

    let top = 0;
    let bottom = n-1;
    while(top < bottom) {
        let temp = matrix[bottom];
        matrix[bottom] = matrix[top];
        matrix[top] = temp;
        top++;
        bottom--;
    }

}

function horizontalFlip(matrix){
    const n = matrix.length;
    for (let i = 0; i < n; i++) {
        let start = 0;
        let end = n-1;
        while(start<end) {
            let temp = matrix[i][start];
            matrix[i][start] = matrix[i][end];
            matrix[i][end] = temp;
            start++;
            end--;
        }
    }
}


function Magic_Squares_3x3() {
    const initialMagicSquare = [[8,1,6],[3,5,7],[4,9,2]];
    const allMagicSquares = [];
    let newMagicSquare = [... initialMagicSquare.map(item => [...item])];
    for(let i = 0 ; i < 4 ; i++){
        allMagicSquares.push([... newMagicSquare.map(item => [...item])]);
        rotate90Anticlockwise(newMagicSquare);
        
    }
    let currentSquares = allMagicSquares.length
    for(let i = 0 ; i < currentSquares ; i++){
        let newSquare = [... allMagicSquares[i].map(item => [...item])]
        horizontalFlip(newSquare);
        allMagicSquares.push(newSquare);
        
    }
    return allMagicSquares;
}

function formingMagicSquare(s) {
    const allMagicSquares = Magic_Squares_3x3();
    const n = allMagicSquares.length;
    const m = s.length;
    const costs = [];
    let cost;
    for(let i = 0 ; i < n; i++){
        cost = 0;
        let currentMagicSquare = allMagicSquares[i];
        for (let j = 0; j < m; j++) {
            for (let k = 0; k < m; k++) {
                cost += Math.abs(s[j][k] - currentMagicSquare[j][k] );
                
            }
            
        }
        costs.push(cost);
    }

    return Math.min(...costs);

}
let s = [[4,9,2],[3,5,7],[8,1,5]];
let cost=formingMagicSquare(s);
console.log(cost);