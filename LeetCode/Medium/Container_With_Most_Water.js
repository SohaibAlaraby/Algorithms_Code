function maxArea(heights){
    let i = 0;
    let j = heights.length - 1;
    let maxArea = 0;
    while(i < j){
        let height = Math.min(heights[i],heights[j]);
        let width = j-i;
        let area = height * width;
        if(area > maxArea) maxArea = area;
        if(height == heights[i]) i++;
        else j--;
    }
    return maxArea;
}
let heights= [1,7,2,5,4,7,3,6];
console.log(maxArea(heights));