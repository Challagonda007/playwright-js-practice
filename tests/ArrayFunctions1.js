//video 7 concepts are array functions part 1


var marks = [55,65,40,50,20,30]


// array function here is .reduce
var totalMarks = marks.reduce((sum,mark)=>sum+mark,0)

console.log(totalMarks)
var evenScores = []
for(let i = 0;i<marks.length;i++)
{
    if(marks[i]%2==0)
    {
        evenScores.push(marks[i])
    }
}

console.log(evenScores)

// with array function - filter

var even = marks.filter(mark=>mark%2==0)
console.log(even)