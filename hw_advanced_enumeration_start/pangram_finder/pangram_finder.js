const PangramFinder = function (phrase) {
  this.phrase = phrase;
  this.alphabet = 'qwertyuiopasdfghjklzxcvbnm'.split('');
}

// PangramFinder.prototype.isPangram = function () {
//   let result = false;
//   //remove spaces in phrase
//   const phraseSpacesRemoved = this.phrase.toLowerCase().replaceAll(/\s+/g, "");
//   const lettersInPhrase = phraseSpacesRemoved.split('');
//   //split phrase into individual letters
//   //check if alphabet includes it
//   this.alphabet.forEach((letter) => {
//       if(lettersInPhrase.includes(letter)) {
//         result = true;
//       } else {
//         result = false;
//       }
//     }
//   );
//   return result;
// }

PangramFinder.prototype.isPangram = function () {
  let result = false;
  const phraseSpacesRemoved = this.phrase.toLowerCase().replace(/[Aa-zA-Z0-9]/g, "");
  const lettersInPhrase = phraseSpacesRemoved.split('');
  
  this.alphabet.forEach((letter) => {
      if(lettersInPhrase.includes(letter)) {
        result = true;
      } else {
        result = false;
      }
    }
  );
  return result;
}

module.exports = PangramFinder;
