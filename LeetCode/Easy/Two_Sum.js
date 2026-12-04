function twoSum(nums,target){
    let numsObj = {};
    for(let i = 0; i < nums.length; i++){
        let currentNum = nums[i];
        let complement = target - currentNum;
        if(complement in numsObj){
            return [numsObj[complement],i];
        }
        numsObj[currentNum] = i;
    }
    return null;
}

let nums = [3,4,5,6];
console.log(twoSum(nums,7));