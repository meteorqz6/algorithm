/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    const stack = [];

    for (let i = 0; i < s.length; i++) {
        const last = stack.at(-1);

        if (s[i] === "(" || s[i] === "[" || s[i] === "{") {
            stack.push(s[i]);
        }

        if (s[i] === ")"){
            if (last === "(") stack.pop();
            else return false;
        }

        if (s[i] === "]") {
            if (last === "[") stack.pop();
            else return false;
        }

        if (s[i] === "}") {
            if (last === "{") stack.pop();
            else return false;
        }
    }

    if (stack.length === 0) return true;
    else return false;
};