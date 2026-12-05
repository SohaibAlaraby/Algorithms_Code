/**
 Do not return anything, modify matrix in-place instead.
 */
// time: O(mxn);
// space: O(1);
//better solution
//helped me
 function setZeroes(matrix: number[][]): void {
    //to remember if we have to zero the first row and col or not
    //as we are going to change their values
    let firstRowZero:boolean = false;
    let firstColZero:boolean = false;

    firstRowZero = matrix[0].includes(0);

    for(let row=0 ; row< matrix.length ; row++){
        if(matrix[row][0] === 0){
            firstColZero = true;
            break;
        }
    }
    //register positions of zeros in first row and col
    //first col => for rows have zeros
    //first row => for cols have zeros
    for(let row = 0 ; row < matrix.length ; row++){
        for(let col = 0 ; col < matrix[row].length ; col++){
            if(matrix[row][col] === 0){
                matrix[0][col] = 0;
                matrix[row][0] = 0;
            }
        }
    }
    //make all rows has zero at the begining to be zero
    for(let row = 1 ; row < matrix.length ; row++){
        for(let col = 1 ; col < matrix[row].length ; col++){
            if(matrix[0][col]===0 || matrix[row][0]===0) matrix[row][col]=0;
        }
    }

    //zero first col
    if(firstColZero){
        for(let row = 0 ; row< matrix.length ; row++){
            matrix[row][0] = 0;
        }
    }
    //zero first row
    if(firstRowZero){
        for(let col = 0 ; col < matrix[0].length ; col++){
            matrix[0][col] = 0;
        }
    }
};

 // time: O(mxn)
 // space: O(m+n)
function setZeroes1(matrix: number[][]): void {
    let rows = new Set<number>();
    let cols = new Set<number>();
    for(let row = 0 ; row < matrix.length ; row++){
        for(let col = 0 ; col < matrix[row].length ; col++){
            if(matrix[row][col] === 0){
                rows.add(row);
                cols.add(col);
            }
        }
    }
    
    for(let row of rows){
        for(let col = 0 ; col < matrix[row].length ; col++){
            matrix[row][col]=0;
        }
    }

    for(let row = 0 ; row < matrix.length ; row++){
        if(rows.has(row)) continue;

        for(let col of cols){
            matrix[row][col] = 0;
        }
    }

};