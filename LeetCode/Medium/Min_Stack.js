class MinStack {
    constructor() {
        this.stack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        let prevMin = this.stack.length===0? val: this.stack[this.stack.length -1].min;
        let nextMin = Math.min( prevMin, val);
        let entry = {min:nextMin, val};
        this.stack.push(entry);
    }

    /**
     * @return {void}
     */
    pop() {
        if(this.stack.length > 0){
            return this.stack.pop().val;
        } 
    }

    /**
     * @return {number}
     */
    top() {
        if(this.stack.length > 0) return this.stack[this.stack.length - 1].val;
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.stack[this.stack.length - 1].min;
    }
}