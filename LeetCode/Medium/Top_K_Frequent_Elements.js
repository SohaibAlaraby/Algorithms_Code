//intuative solution
// time: O(K.N) and K may be equal N so O(N^2)
//not the most optimal solution 

function topKFrequent1(nums,k) {
    const freqMap = new Map();
    const numsCount = nums.length;
    //setting Frequency hash map
    for (let i = 0; i < numsCount; i++) {
        const element = nums[i];
        if(freqMap.has(element)){
            let prevCount = freqMap.get(element);
            freqMap.set(element,prevCount + 1);
        } else {
            freqMap.set(element, 1);
        }
    }
    const kMaxs=[];
    while(k > 0){
        let maxCount = 0;
        let maxNumber = null;
        for(let [num,freq] of freqMap) {
            if(freq >= maxCount) {
                maxCount = freq;
                maxNumber = num;
            }
        }
        kMaxs.push(maxNumber);
        freqMap.delete(maxNumber);
        k--;

    }
    return kMaxs;
}

function topKFrequent(nums,k) {
    const freqMap = new Map();
    const numsCount = nums.length;
    //setting Frequency hash map
    for (let i = 0; i < numsCount; i++) {
        const element = nums[i];
        if(freqMap.has(element)){
            let prevCount = freqMap.get(element);
            freqMap.set(element,prevCount + 1); //++prevCount is not a good practice
        } else {
            freqMap.set(element, 1);
        }
    }
    /*
        if we have nums = [10];
        10 has frequency 1 so numsFreqIndexArr[1] = 10
        which mean bucket sort array must be nums numbers + 1
    */
    const numsFreqIndexArr = new Array(numsCount + 1); 
    for(let [num,freq] of freqMap) {
        if(numsFreqIndexArr[freq]){
            numsFreqIndexArr[freq].push(num);
        } else {
            numsFreqIndexArr[freq] = [num];
        }
        
    }
    const kMaxs=[];
    let start = numsCount;
    for(let i = start; i >= 0; i--){
        let bucketArr = numsFreqIndexArr[i];
        if(bucketArr){
            for(let num of bucketArr) {
                kMaxs.push(num);
                if(kMaxs.length >= k) return kMaxs;
            }

        }
    }
    return kMaxs;
}
let nums = [1,2,2,3,3,3];
let k = 2;

console.log(topKFrequent(nums,k));