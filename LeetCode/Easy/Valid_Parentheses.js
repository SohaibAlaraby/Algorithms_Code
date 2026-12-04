function isValid(s){
    let openParSet = new Set(['(','{','[']);
    let closeParSet = new Set([')','}',']']);
    let ParenthesesStack = [];

    for(let char of s){
        if(openParSet.has(char)){
            ParenthesesStack.push(char);
        } else if(closeParSet.has(char)) {
            if(ParenthesesStack.length === 0) return false;
            let stackChar= ParenthesesStack.pop();
            if( !((stackChar === '(' && char === ')')
                ||(stackChar === '{' && char === '}')
                ||(stackChar === '[' && char === ']'))){
                    return false;
                } 
        }
    }
    return ParenthesesStack.length === 0;

}
let s = "]]";
console.log(isValid(s));