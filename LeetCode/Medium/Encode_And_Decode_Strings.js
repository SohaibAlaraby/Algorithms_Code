function encode(strs) {
    let encoded_strs = "";
    for(let str of strs) {
        let strLength = str.length;
        encoded_strs += `${strLength}:${str}`;
    }
    return encoded_strs;
}
function decode(strs) {
    let decoded_strs = [];
        let word = '';
        let wordCount = +strs[0]
        let i = 0;
        let j =0;
        while(i < strs.length) {
            j = i;
            while(strs[j] !== ':'){
                j++;
            }
            wordCount = +strs.slice(i,j);
            word = strs.slice(j + 1,j+1+wordCount);
            decoded_strs.push(word);
            i = j + 1 + wordCount;
        }

        return decoded_strs;

}

let strs = ["a:b", "c"];
let encoded = encode(strs);
console.log(encoded);
console.log(decode(encoded));