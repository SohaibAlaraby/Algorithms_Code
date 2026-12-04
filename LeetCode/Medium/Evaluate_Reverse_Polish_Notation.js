
//time:O(N)
//space:O(N)
function evalRPN(tokens) {
    let opSet = new Set(['+','-','*','/']);
    let numStack = [];
    for(let token of tokens) {
        if(opSet.has(token)) {
            let num2 = +numStack.pop();
            let num1 = +numStack.pop();
            let result;
            switch(token){
                case '+':{
                    result = num1 + num2;
                    break;
                } 
                case '-':{
                    result = num1 - num2;
                    break;
                } 
                case '*':{
                    result = num1 * num2;
                    break;
                } 
                case '/':{
                    result = Math.trunc(num1 / num2);
                    break;
                } 
            }
            numStack.push(result);
        }else{
            numStack.push(token);
        }
    }
    return +numStack.pop();
}

let tokens =["1","2","+","3","*","4","-"];
console.log(evalRPN(tokens));