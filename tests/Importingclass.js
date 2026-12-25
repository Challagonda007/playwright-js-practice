// video 17 concepts are using module.exports to make that class avialble for public and that we are accessing here by using this
// require(./filename') and capturing one varibalea and same creating the object then object.propertyname

const impclass = require('./Classes')

let one = new impclass('Ramu',' Nandan');

console.log(one.fullName())