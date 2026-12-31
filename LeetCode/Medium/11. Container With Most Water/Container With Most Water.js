/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(height) {
    let max = -Infinity;
    let left = 0;
    let right = height.length - 1;

    while (left !== right) {
        const currentArea = (right - left) * Math.min(height[left], height[right]);

        if (height[left] <= height[right]) left++;
        else right--;

        if (currentArea > max) {
            max = currentArea;
        } 
    }

    return max;
};