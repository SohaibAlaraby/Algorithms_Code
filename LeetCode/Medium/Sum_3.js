function threeSum(nums) {
        nums.sort((a,b)=>a-b);
        let Sum_3 = [];
        for(let i = 0; i < nums.length-2 ; i++){
            if(nums[i] === nums[i-1]) continue;
            let j = i + 1;
            let k =nums.length - 1;
            let sum;
            while(j < k) {
                sum = nums[i] + nums[j] + nums[k];
                if(sum < 0){
                    j++;
                }
                if(sum > 0){
                    k--;
                }
                if(sum === 0){
                    Sum_3.push([nums[i],nums[j],nums[k]]);

                    do j++; while(nums[j] === nums[j-1]);
                    do k--; while(nums[k] === nums[k+1]);
                }
            }
        }
        return Sum_3;
        
    }

let nums = [-1,0,1,2,-1,-4];

console.log(threeSum(nums));