// video 16 concepts are classes acessing , creating direct property, getter property and method

module.exports = class person {
    age = 26;
    get location()
    {
        return 'india'
    }

    constructor(firstName,lastName)
    {
        this.firstName = firstName;
        this.lastName = lastName;
    }

    fullName()
    {
        console.log(this.firstName+this.lastName)
    }
}

//in order to access the properties of the class we need to create object for the class as below:
// let per = new person('Vineeth','Reddy')

// // acessing property
// console.log(per.age)
// console.log(per.location)
// console.log(per.fullName())