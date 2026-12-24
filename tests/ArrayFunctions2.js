// video 8 - array functions part 2

var numbers = [10,15,20,25,30,35,40,50]

var sum = numbers.filter(num=>num%2==0).map(num=>num*3).reduce((sum,each)=>sum+each,0); // 30 60 90 120 150

console.log(sum)