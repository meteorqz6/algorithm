/**
 * @param {number[]} nums
 * @return {number}
 */
var lengthOfLIS = function(nums) {
    const dp = new Array(nums.length).fill(1);
    
    for (let i = 0; i < nums.length; i++) {
        let maxLength = 0;
        for (let j = 0; j < i; j++) {
            if (nums[i] > nums[j]) {
                maxLength = Math.max(maxLength, dp[j]);
            }
        }
        dp[i] += maxLength;
    }

    return Math.max(...dp);
};