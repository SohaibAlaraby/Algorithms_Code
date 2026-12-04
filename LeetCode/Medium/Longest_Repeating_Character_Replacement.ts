

function characterReplacement(s: string, k:number): number{

    let l = 0;
    let longest = 0;
    let counts:number[] = new Array(26).fill(0);
    for(let r = 0 ; r < s.length ; r++){
        counts[s.charCodeAt(r) - 65] += 1;
        
        while (r-l+1 - Math.max(...counts) > k) {
            counts[s.charCodeAt(l)-65] -=1;
            l+=1;
        }

        longest = Math.max(longest, r-l+1);
    }
    return longest;
}