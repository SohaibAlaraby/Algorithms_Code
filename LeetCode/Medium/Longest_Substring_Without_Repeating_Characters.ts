//hash map solution
//Time: O(N)
// Space: O(Min(N,M)) 
// -> N is string length 
// -> M is the number of unique alphabet.
// max M is 26 (Alphabet)
function lengthOfLongestSubstring(s:string): number {
    let left:number = 0;
    let maxLength:number = 0;
    const charMap = new Map<string,number>();
    for(let right = 0 ; right < s.length ; right++) {
        let char = s[right];
        if(charMap.has(char) && charMap.get(char)! >= left){
            left = charMap.get(char)! + 1;
        }
        charMap.set(char,right);
        let currentLength = right - left + 1;
        maxLength = Math.max(maxLength, currentLength);
    }
    return maxLength;
}

let ss:string = "abcade";
console.log(lengthOfLongestSubstring(ss));