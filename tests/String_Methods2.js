// video 13 concepts are string concatenation and indexof and find the count of the characters found in the string

var day = 'Tuesday is funday'

var sentence = day + " is midday of the week";

console.log(sentence);

var index = day.indexOf('day');
console.log(index);


// finding the number of times the day is occuring

var count = 0;

var index1 = sentence.indexOf('day');

while(index1!==-1)
{
    count++
    index1 = sentence.indexOf('day',index1+1);
}

console.log(count)