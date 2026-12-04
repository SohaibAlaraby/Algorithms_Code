

//two pointers approach
// time: O(n);
//space O(1);
function trap(heights) {
    let trapedWater = 0;
    let left = 0;
    let right = heights.length - 1;
    let maxLeft = heights[left];
    let maxRight = heights[right];
    while(left < right) {
        if(heights[left] < heights[right]){
            if(heights[left] >= maxLeft){
                maxLeft = heights[left];
            } else {
                trapedWater += maxLeft - heights[left];
            }
            left++;
        }else{
            if(heights[right] >= maxRight){
                maxRight = heights[right];
            } else {
                trapedWater += maxRight - heights[right];
            }
            right--;
        }
    }
    return trapedWater;
}
let heights = [4,2,0,3,2,5];
console.log(trap(heights));

// Dynamic Programming approach 
// time: O(n);
//space O(n);

function trap(heights) {
    if (!heights || heights.length === 0) return 0;
    
    let n = heights.length;
    let leftMax = new Array(n);
    let rightMax = new Array(n);
    let trappedWater = 0;
    
    // حساب أعلى الأعمدة من الشمال
    leftMax[0] = heights[0];
    for (let i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1], heights[i]);
    }
    
    // حساب أعلى الأعمدة من اليمين
    rightMax[n - 1] = heights[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1], heights[i]);
    }
    
    // حساب المية علطول
    for (let i = 0; i < n; i++) {
        trappedWater += Math.min(leftMax[i], rightMax[i]) - heights[i];
    }
    
    return trappedWater;
}

//brute force approach
// time: O(n^2);
//space O(1);
 function trap_bruteForce(heights){

    let trapedWater = 0;

    for(let i = 0; i < heights.length; i++){

        let j = i-1;

        let k = i+1;

        let maxLeft = 0;

        let maxRight = 0;

        while(j >= 0 || k < heights.length){

            if(heights[j] > maxLeft) {

                maxLeft = heights[j];

            }

            if(heights[k] > maxRight) {

                maxRight = heights[k];

            }

            if(j >= 0) j--;

            if(k < heights.length) k++;

        }

        let waterAmount = Math.min(maxLeft,maxRight) - heights[i];

        if(waterAmount < 0) waterAmount = 0;

        trapedWater += waterAmount;

    }

    return trapedWater;

}