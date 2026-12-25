// video 15 concepts are objects related in and itertating over objects and add bojects propery - method 

let person = 
{
    firstName :'vineeth',
    lastName :'reddy',
    fullName : function()
    {
        console.log(this.firstName+this.lastName)
    }

}


// in operator
console.log('gender' in person);
console.log('firstName' in person);


// iterating over the objects and printing the values

for(let key in person)
{
    console.log(person[key]);
}

//printing or accessing the objects property (method)
console.log(person.fullName())