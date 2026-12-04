function isAnagram(s, t) {

        if(s.length !== t.length) return false;
        let obj = {};

        for(let i = 0; i < s.length ; i++) {
            let char = s[i];
            obj[char] = (obj[char] || 0) + 1;
        }
        for(let i = 0; i < t.length ; i++) {
            let char = t[i];
            if(!obj[char]) return false;
            obj[char]--;
        }
        return true;

    }
    let s = "a"; 
    let t = "aa";
    console.log(isAnagram(s,t));