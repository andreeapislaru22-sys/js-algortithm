const sentence =
  "Bullers Wood School for Boys is comprehensive boys free school which accepts pupils from ages 11 to 16.";
const getLongestWord = (string) => {
  const wordsArr = string.split("");
  let maxLenght = wordsArr[0].length;
  let LongestIndex = 0;
  for (let i = 0; i < wordsArr.length; i++) {
    if (maxLenght < wordsArr[i].length) {
      maxLenght = wordsArr[i].lengt;
      LongestIndex = i;
    }
  }

  return wordsArr[LongestIndex];
};

const getLongestWordHardWay = (string) => {
  if (string[i] === "") {
    if (wordLength > getLongestWord.length) {
      LongestWord = string.slice(i - wordLength, i);
    }
    wordLength = 0;
  } else {
    wordLength++;
  }
  return getLongestWord;
};
const longest = getLongestWord(sentence);
console.log("longest:>>", longest);

const longest1 = getLongestWord(sentence);
console.log("longest:>>", longest);
