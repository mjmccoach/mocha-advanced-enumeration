const IsogramFinder = function (word) {
    this.word = word;
}

IsogramFinder.prototype.isIsogram = function () {
    const wordArray = this.word.toLowerCase().split('');
    const uniques = new Set(wordArray.map((item) => item));
    if([...uniques].length === this.word.length) {
        return true;
    }
    return false;
}

module.exports = IsogramFinder;
