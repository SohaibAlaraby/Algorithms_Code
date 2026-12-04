function topKFrequent(words, k){
    const freqMap = new Map();
    const wordsCount = words.length;
    //setting Frequency hash map
    for(let word of words) {
        freqMap.set(word,(freqMap.get(word) || 0) + 1);
    }
    /*
        if we have words = [10];
        10 has frequency 1 so wordsFreqIndexArr[1] = 10
        which mean bucket sort array must be words + 1
    */
    const wordsFreqIndexArr = new Array(wordsCount + 1); 
    for(let [word,freq] of freqMap) {
        if(wordsFreqIndexArr[freq]){
            wordsFreqIndexArr[freq].push(word);
        } else {
            wordsFreqIndexArr[freq] = [word];
        }
    }


    const kMaxs=[];
    let start = wordsCount;
    for(let i = start; i >= 0; i--){
        let bucketArr = wordsFreqIndexArr[i];
        if(bucketArr){
            bucketArr.sort(); //sorting array of words
            for(let word of bucketArr) {
                kMaxs.push(word);
                if(kMaxs.length >= k) return kMaxs;
            }

        }
    }
    return kMaxs;
}
let nums = ["i","love","leetcode","i","love","coding"];
let k = 3;

console.log(topKFrequent(nums,k));