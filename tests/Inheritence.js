// video 18 concepts are inheritence, super class 


const imp = require('./Classes')

class pet extends imp
{

    get location()
    {
        return 'bluecross'
    }
    constructor(firstName,lastName)
    {
        super(firstName,lastName)
    }
}


let Pet = new pet('ras','rin')
console.log(Pet.fullName())

console.log(Pet.location)