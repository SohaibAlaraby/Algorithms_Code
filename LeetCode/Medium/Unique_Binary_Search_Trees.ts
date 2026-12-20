function numTrees(n: number): number {
        
    let dp = new Array(n+1).fill(0);
    dp[0] = 1;
    dp[1] = 1;
    for(let nodes = 2 ; nodes<=n ; nodes++){
        for(let root = 1 ; root<=nodes ; root++){
            let leftCount = root-1;
            let rightCount = nodes-root;
            dp[nodes] += dp[leftCount] * dp[rightCount];
            console.log(`dp[nodes]=${dp[nodes]},dp[left]=${dp[leftCount]}, dp[right]=${dp[rightCount]}`);
        }
        console.log(dp);
    }
    return dp[n];
};

numTrees(3);