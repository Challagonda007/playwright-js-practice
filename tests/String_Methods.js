
// video 12 concepts are strings and its methods part 1
var fruit = 'Mango '


// accessing the element or character based on index position
console.log(fruit[2]);


//gives the count of the characters in the string
console.log(fruit.length)


// removes the trailing or leading spaces
console.log(fruit.trim().length)


// gives the substring from the main string based on start and end index
var sliced = fruit.slice(0,3)
console.log(sliced)

// splits the string based on delimiter
var splited = fruit.split('g')
console.log(splited)


var num1 = '25'
var num2 = '27'

// converitn the numeric string to number with parseInt
var diff = parseInt(num1) - parseInt(num2)
console.log(diff)

// converting the number back to string with toString()
var now = diff.toString()
console.log(typeof(now))