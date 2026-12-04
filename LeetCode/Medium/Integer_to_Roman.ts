
export function intToRoman(num:number): string{
    if(num <= 0 || num % 1 !== 0 ) throw new Error("Negative Numbers Not Allowed");

    let symbols= new Map();
    symbols.set(1, 'I');
    symbols.set(5, 'V');
    symbols.set(10, 'X');
    symbols.set(50, 'L');
    symbols.set(100, 'C');
    symbols.set(500, 'D');
    symbols.set(1000, 'M');

    let nums = [];
    let mod = 10;
    while(num > 0){
        let partialNum = num%mod;
        nums.push(partialNum);
        num-=partialNum;
        mod*=10;
    }
    // console.log(nums);
    let romanNum = '';

    for(let i = nums.length-1 ; i >= 0; i--){
        let part = nums[i];
        if(part === 0) continue;
        if(symbols.has(part)){
            //direct case: if the part is a key
            romanNum+= symbols.get(part);
        } else if(part === 4 * Math.pow(10,i) || part === 9 * Math.pow(10,i)){
            let base = Math.pow(10,i);
            romanNum += symbols.get(base) + symbols.get(part+base);

        } else {
            while(part > 0){
                let keys = symbols.keys()
                let keyLess;
                for(let key of keys){
                    if(key > part) break;
                    keyLess = key;
                }
                // console.log(keyLess);
                romanNum += symbols.get(keyLess);
                part -= keyLess;
            }
        }
    }
    return romanNum;

}
