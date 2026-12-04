
//intuative solution
//time: O(M.Nlog(N))

function groupAnagrams1(strs) {
const strNums = strs.length;
    const strMap = new Map();
    for(let i = 0; i < strNums; i++){
        const sortedStr = strs[i].split('').sort().join('');
        if(strMap.has(sortedStr)) {
            strMap.get(sortedStr).push(strs[i]);
        } else {
            strMap.set(sortedStr, [strs[i]]);
        }
    }
    const output = [];
    for(let [,str] of strMap){
        output.push([...str]);
    }
    return output;

}

//optimal solution
// time: O(M.N)

function groupAnagrams(strs) {
    
    let strMap = new Map();
    for(let i = 0; i < strs.length; i++) {
        const Alphabet = new Array(26).fill(0);
        // console.log(Alphabet);
        const str = strs[i]; 
        const strLength = str.length;
        //fill Alphabet array;
        for(let i = 0; i< strLength; i++) {
            let code = str.charCodeAt(i);
            let index = code - 97;
            Alphabet[index]++;
        }
        //convert array to word
        //counting sort algorithms
        let word = Alphabet.reduce((word,count,index) => {
            let code = index + 97;
            let char = String.fromCharCode(code);
            while(count > 0) {
                word += char;
                count--;
            }
            return word;
        },'');

        /*other and simpler approach
            let word = Alphabet.join(',');
            this approach saves effort of converting codes to strings
            and save memory of altering word string immutably
            Do not use join('') as if input = [ [ 'bdddddddddd' ], [ 'bbbbbbbbbbc' ] ] it will not work correctly
        */
        //insert value in the right key entry
        if(strMap.has(word)){
            strMap.get(word).push(str);
        } else {
            strMap.set(word,[str]);
        }
    }
    // covert Map values to array
    return Array.from(strMap.values());

}
let strs = ["bdddddddddd","bbbbbbbbbbc"];
console.log(groupAnagrams(strs));