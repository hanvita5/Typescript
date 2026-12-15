 
//Destructuring allows you to extract values from arrays and objects.

//Without destructuring:

const employee1 = {
    name1: "Sandhya",
    role1: "Senior QA Engineer"
};

const name1 = employee1.name1;
const role1 = employee1.role1;

//With destructuring:

const employee2 = {
    name2: "Sandhya",
    role2: "Senior QA Engineer"
};

const { name2, role2 } = employee2;

console.log(name2);
console.log(role2);

//Why is it useful?

//When working with test data, you can directly extract the required values instead of repeatedly accessing object properties.

//Spread operator
//The spread operator (...) copies or expands the contents of arrays and objects.

const browsers1 = ["Chrome", "Firefox"];

const browsers2 = [...browsers1, "Edge"];

console.log(browsers2);
