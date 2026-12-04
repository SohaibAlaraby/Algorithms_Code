/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */

function inorderTraversal(root) {
    let stack = [];
    let current = root; // الـ current هنا هو الأوبجكت نفسه مش index
    let output = [];

    // طول ما الـ current مش null (يعني فيه Node حقيقية) أو الـ Stack فيه عناصر
    while (current !== null || stack.length > 0) {
        
        // 1. اذهب لأقصى الشمال وخزن العناصر في الـ Stack
        while (current !== null) {
            stack.push(current);
            current = current.left; // بدل leftChild[current] بنمشي بالـ Pointer
        }

        // 2. وصلنا لطريق مسدود، ارفع العنصر واطبعه
        current = stack.pop();
        output.push(current.val); // بناخد الـ val من جوه الأوبجكت

        // 3. اتجه لليمين
        current = current.right; // بدل rightChild[current]
    }

    return output;
}