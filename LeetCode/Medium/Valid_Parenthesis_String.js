function checkValidString(s){
    let ParenthesesStack = [];
    let starStack = [];

    for(let i = 0; i<s.length; i++){
        let char = s[i];
        if(char ==='('){
            ParenthesesStack.push(i);
        }

        if(char === ')'){
            if(ParenthesesStack.length !== 0) {
                ParenthesesStack.pop();
                continue;
            } else if(starStack.length !== 0) {
                starStack.pop();
                continue;
            } else {
                return false;
            }
        }

        if(char === '*') {
            starStack.push(i);
        }
    }
    if(ParenthesesStack.length > starStack.length) return false;
    while(ParenthesesStack.length > 0){
        let ParentheseIndex = ParenthesesStack.pop();
        let StarIndex = starStack.pop();
        if(ParentheseIndex > StarIndex ) return false
    }
    return true;
}
let s = "**(*";
console.log(checkValidString(s));