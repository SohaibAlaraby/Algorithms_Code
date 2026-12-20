function checkIfInstanceOf(obj: any, classFunction: any): boolean {

    if(obj===null || obj === undefined || typeof classFunction !== 'function') {
        return false
    }
    let objProto = Object.getPrototypeOf(obj);
    while(objProto){
        if(objProto === classFunction.prototype){
            return true
        }
        objProto= Object.getPrototypeOf(objProto);
    }
    return false;
};
