//time: O(N) 
//space: O(N)
function productExceptSelf1(nums) {
    let prefix = [];
    let prefixProduct = 1;
    prefix.push(prefixProduct);
    for(let i = 1; i < nums.length ; i++) {
        prefixProduct *= nums[i-1];
        prefix.push(prefixProduct);
    }
    let postfix = [];
    let postfixProduct = 1;
    postfix.push(postfixProduct);
    for(let i = nums.length - 2; i >= 0 ; i--) {
        postfixProduct *= nums[i+1];
        postfix.push(postfixProduct);
    }

    let result = [];
    for(let i = 0 ; i < nums.length ; i++ ) {
        let product = prefix[i] * postfix[nums.length-1-i];
        result.push(product);
    }
    return result;
}
//optimal solution
//time:O(N)
//space:O(1)
function productExceptSelf(nums) {
    let numsSize = nums.length;
    let result = new Array(numsSize).fill(1);
    let prefixProduct = 1;
    let postfixProduct = 1;
    for(let i = 0; i < numsSize; i++) {
        result[i] *= prefixProduct;
        result[numsSize-1-i] *= postfixProduct;

        prefixProduct *= nums[i];
        postfixProduct *= nums [numsSize-1-i];
    }
    return result;
}

let nums = [1,2,4,6];
console.log(productExceptSelf(nums));