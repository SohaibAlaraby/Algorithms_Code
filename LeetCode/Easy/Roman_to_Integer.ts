function romanToInt(s: string): number {

    let symbols= new Map();
    symbols.set('I', 1);
    symbols.set('V', 5);
    symbols.set('X', 10);
    symbols.set('L', 50);
    symbols.set('C', 100);
    symbols.set('D', 500);
    symbols.set('M', 1000);

    let num = 0;
    for(let i = 0 ; i < s.length ; i++){
        if( i < s.length-1 && (symbols.get(s[i]) < symbols.get(s[i+1])) 
        ){
            num-=symbols.get(s[i]);
        } else {
            num+=symbols.get(s[i]);
        }
    }

    return num;
};
let s = "MCMXCIV";
console.log(romanToInt(s));