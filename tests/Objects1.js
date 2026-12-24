let person = 
{
    firstname : 'vineeth',
    lastname : 'reddy'
} 

// printing the complete object
console.log(person)


// accessing the object properties

console.log(person.firstname)    // using the dot notation accessed the object property
console.log(person['lastname'])  // using the bracket notation which we use for the array 

// updating the object property
person.lastname = 'challagonda'

// adding a new object property
person.gender = 'male'

console.log(person)

//deleting the property of the object

delete person.gender
console.log(person)
