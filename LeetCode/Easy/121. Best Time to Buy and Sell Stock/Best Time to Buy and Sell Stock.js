/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let maxProfit = -Infinity;
    let minPrice = Infinity;

    for (let i = 0; i < prices.length; i++) {
        if (prices[i] < minPrice) minPrice = prices[i];
        let profit = prices[i] - minPrice;
        if (profit > maxProfit) maxProfit = profit;
    }
    
    if (maxProfit <= 0) return 0;
    else return maxProfit;
};
// 