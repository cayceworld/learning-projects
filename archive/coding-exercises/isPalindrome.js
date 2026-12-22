function isPalindrome(word) {
    const wordArr = word.split("");
    return word === wordArr.reverse().join("");
}