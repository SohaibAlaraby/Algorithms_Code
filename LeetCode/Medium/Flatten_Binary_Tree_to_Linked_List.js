/*
    There is 3 Traversal Depth First Search
    1- PreOrder Traversal Node -> left -> right
    2- InOrder Traversal left -> Node -> right
    1- PreOrder Traversal left -> right -> Node
*/


//Morris Traversal
//time: O(N)
//space: O(1) --> in place
function flatten(root) {
    let current = root;

    while(current !== null) {

        if(current.left !== null){
            let rightmost = current.left;

            while(rightmost.right !== null){
                rightmost = rightmost.right;
            }

            rightmost.right=current.right;
            current.right = current.left;
            current.left = null;
        }

        current = current.right;
    }
}
