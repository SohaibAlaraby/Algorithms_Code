//Time : O(N)
//Space: O(1)
function maxProfit_SlidingWindow(prices){
    let left = 0;
    let right = 1;
    let maxProfit = 0;
    while(right < prices.length){
        let profit = 0;
        if(prices[left] > prices[right]){
            left = right;
            right++;
            continue;
        }
        profit = prices[right] - prices[left];
        maxProfit = profit > maxProfit? profit : maxProfit;
        right++;
    }

    return maxProfit;
}

function maxProfit(prices){
    let minPrice = Infinity;
    let maxProfit = 0;
    for(let price of prices) {
        if(price < minPrice){
            minPrice = price;
        }else if(price - minPrice > maxProfit){
            maxProfit = price - minPrice;
        }
    }
    return maxProfit;
}



let prices = [10,8,7,5,2];

console.log(maxProfit(prices));