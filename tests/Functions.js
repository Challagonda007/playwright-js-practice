// video 10 concepts are functions - standard, anonymous, arrow functions

// standard function

function sum(a,b)
{
    return a+b
}

var add = sum(2,3)
console.log(add);



// anonymous function

var fun = function(c,d)
{
    return c+d
}

console.log(fun(3,5));


// moderrn way of functions is --- arror functions

var arrow = (e,f)=> e+f
console.log(arrow(1,2));