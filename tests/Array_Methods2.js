// video 6 concepts are array methods 

var one = [1,2,3,4,5]


// gives the index position of the element in the array

console.log(one.indexOf(1))

//checks if the number 2 is presnet in the array or not
console.log(one.includes(2))


// gives subtring from the main string
var slice = one.slice(0,3)
console.log(slice)

console.log(one)


// iterating over the array elements
for(let i=0;i<one.length;i++)
{
    console.log(one[i])
}


// iterating and printing the sum of elements of the array
var sum = 0
for(let i=0;i<one.length;i++)
{
    sum = sum +one[i]
}
console.log(sum)