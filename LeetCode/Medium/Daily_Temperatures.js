//optimum solution
// monotonic decreasing stack
//time:O(N)

function dailyTemperatures(temperatures){
    let n = temperatures.length;
    let result = new Array(n).fill(0);
    let stack = [];
    for(let i = 0; i < n ; i++) {

        while(stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]){
            let dayIndex = stack.pop();
            result[dayIndex] = i - dayIndex; 
        }
        stack.push(i);
    }

    return result;
}


//brute force
//time:O(N^2)
function dailyTemperatures_brute_force(temperatures) {
    let result = [];
    for(let i = 0; i < temperatures.length ; i++){
        let distance = 0;
        for (let j = i + 1; j < temperatures.length; j++) {
            if(temperatures[j] > temperatures[i]){ 
                distance = j - i;
                break;
            }
        }
        result.push(distance);
    }
    return result;
}

let  temperatures =  [30,38,30,36,35,40,28];
console.log(dailyTemperatures(temperatures));