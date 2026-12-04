//intuative solution
function simplifyPath_Stack(path) {
    let n = path.length;
    let pathStack = [];
    let fileName ='';
    let dotCount = 0;
    for(let i = 0; i < n;i++){
        if(path[i] === '/') {
            fileName = '';
            continue;
        } else if(path[i] === '.'){
            let j = i;
            while(j < n-1 && path[j + 1] !== '/'){
                fileName += path[j++];
                // dotCount++;
            }
            fileName += path[j];

            if(fileName == '..'){
                pathStack.pop();
            }else if(fileName.length >= 2){
                pathStack.push(fileName);
            }
            i = j;
        } else {
            let j = i;
            while(j < n-1 && path[j+1] !== '/' ){
                fileName += path[j++];
                // dotCount++;
            }
            fileName += path[j];
            if(fileName.length > 0) {
                pathStack.push(fileName);
            }
            i = j;
        }

    }
    let simplifyPath =''
    if(pathStack.length === 0) return '/';
    for(let file of pathStack){
        simplifyPath += `/${file}`;
    }
    return simplifyPath;
}
//more optimum and clean solution
//O(N)
function simplifyPath(path){
    let stack = [];
    let folderNames = path.split('/');
    for(let folderName of folderNames) {
        switch(folderName) {
            case '..':{
                stack.pop(); 
                break;
            }
            case '':
            case '.': break;
            default:stack.push(folderName);
        }
    }
    return '/' + stack.join('/');
}
let path = "/home//foo/";
console.log(simplifyPath(path));