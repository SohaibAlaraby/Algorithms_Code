
//O(N)
function carFleet(target, position, speed) {
        let n = position.length;
        let stack = [];
        let carsArr = [];
        for(let i = 0; i < n ; i++){
            let car = {
                position: position[i],
                speed: speed[i],
                timeToArrive: (target - position[i])/speed[i]
            }
            carsArr.push(car); 
        }
        carsArr.sort((car1,car2) => car2.position - car1.position);

        for(let i = 0; i < n; i++) {
            stack.push(carsArr[i].timeToArrive);
            if(stack.length > 1 && stack[stack.length - 1] <= stack[stack.length - 2]){
                stack.pop();
            }
            
        }
        return stack.length;
}

 let target = 10;
 let position = [0,2,4];
 let speed = [4,2,1];
 console.log(carFleet(target, position, speed));
