//using set
function hasDuplicate(nums) {
    return new Set(nums).size !== nums.length;
}

function hasDuplicate(nums) {
    let seen = new Set();
    
    for (let num of nums) {
        if (seen.has(num)) {
            return true;
        }
        seen.add(num);
    }
    return false;
}