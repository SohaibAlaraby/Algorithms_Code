
//optimum solution
//time: O(N)
//space: O(N)
function largestRectangleArea(heights) {
    let n = heights.length;
    let rightMinArr = new Array(n).fill(n);
    let stack = [];
    for(let i = 0 ; i < n ; i++){

        while(stack.length > 0 && heights[i]< heights[stack[stack.length - 1]]) {
            let index = stack.pop();
            rightMinArr[index] = i;

        }
        stack.push(i);
    }

    let leftMinArr = new Array(n).fill(-1);
    stack = [];
    for(let i = n-1 ; i >= 0 ; i--){

        while(stack.length > 0 && heights[i]< heights[stack[stack.length - 1]]) {
            let index = stack.pop();
            leftMinArr[index] = i;

        }
        stack.push(i);
    }
    let maxArea = 0;

    for(let i = 0; i < n; i++) {
        let width = rightMinArr[i]-leftMinArr[i]-1;
        let height = heights[i];
        let Area = width * height;
        if(Area > maxArea) maxArea = Area;
    }
    return maxArea;
}

let heights = [1,3,7];
console.log(largestRectangleArea(heights));