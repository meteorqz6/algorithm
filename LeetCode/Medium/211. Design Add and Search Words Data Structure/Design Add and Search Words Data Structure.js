
var WordDictionary = function() {
    this.children = new Map();
    this.isEnd = false;
};

/** 
 * @param {string} word
 * @return {void}
 */
WordDictionary.prototype.addWord = function(word) {
    let node = this;

    for (const char of word) {
        if (!node.children.has(char)) {
            node.children.set(char, new WordDictionary());
        }
        node = node.children.get(char);
    }

    node.isEnd = true;
};

/** 
 * @param {string} word
 * @return {boolean}
 */
WordDictionary.prototype.search = function(word) {

    const dfs = (node, index) => {
        const char = word[index];

        if (index === word.length) return node.isEnd;

        if (char === ".") {
            const children = node.children.values();

            for (const child of children) {
                const result = dfs(child, index + 1);

                if (result === true) return true;
            }
            return false;
        }

        if (!node.children.has(char)) return false;

        return dfs(node.children.get(char), index + 1);
    };

    return dfs(this, 0);
};

/** 
 * Your WordDictionary object will be instantiated and called as such:
 * var obj = new WordDictionary()
 * obj.addWord(word)
 * var param_2 = obj.search(word)
 */