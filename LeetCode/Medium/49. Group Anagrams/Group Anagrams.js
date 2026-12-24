/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
     const groupMap = new Map();

    for (const str of strs) {
        const sortStr = str.split("").sort().join("");

        if (!groupMap.has(sortStr)) {
            groupMap.set(sortStr, []);
        }
        groupMap.get(sortStr).push(str);
    }
    
    const result = Array.from(groupMap.values());

    return result;
};