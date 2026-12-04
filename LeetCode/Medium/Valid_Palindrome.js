function isAlphaNumeric(char){
    return (char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z') || (char>='0' && char<='9')
}
function isPalindrome(s) {
        let i = 0;
        let j = s.length - 1;
        while(i < j){
            let isAlphaNumeric = isAlphaNumeric(s[i]);
            if(!isAlphaNumeric) {
                i++;
                continue;
            }

            isAlphaNumeric = isAlphaNumeric(s[j]);

            if(!isAlphaNumeric) {
                j--;
                continue;
            }
            if(s[i].toLowerCase() !== s[j].toLowerCase()){
                return false;
            }

            i++;
            j--;
        }
        return true
}

let str="0P";

console.log(isPalindrome(str));