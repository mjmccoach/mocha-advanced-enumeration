const AnagramFinder = function (word) {
    this.word = word;
}

AnagramFinder.prototype.findAnagrams = function (otherWords) {
    let result = []
    const lettersFromWord = this.word.toLowerCase().split('');
    console.log("Other Words ", otherWords);
    otherWords.forEach((word) => {
        console.log("Hello");
        let candidateLetters = word.toLowerCase().split('');
        console.log("Candidate letters ", candidateLetters);
        //compare each letter from word with each letter in otherword
        if (lettersFromWord.every(word)) {
            result.push(word);
        }
        ///act 
        //cat dog

    });
    return result;
}

module.exports = AnagramFinder;
