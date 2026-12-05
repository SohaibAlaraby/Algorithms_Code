//Hash Map and Recursion
//complexity: O(n.4^n)

function letterCombinations(digits: string): string[] {
    
    let result:string[] = [];
    let numberLetterMap = new Map([
        ['2', ['a','b','c']],
        ['3', ['d','e','f']],
        ['4', ['g','h','i']],
        ['5', ['j','k','l']],
        ['6', ['m','n','o']],
        ['7', ['p','q','r','s']],
        ['8', ['t','u','v']],
        ['9', ['w','x','y','z']],

    ]);
    //i index of digit 
    //curStr entry of the solution
    function backTrack(i:number, curStr:string){
        if(curStr.length === digits.length){//or i === digits.length
            result.push(curStr);
            return;
        }

        for(let char of numberLetterMap.get(digits[i])!){
            backTrack(i+1,curStr + char);
        }
    }
    if(digits) backTrack(0,'');

    return result;
};

console.log(letterCombinations('23'));