/*Data type	Example	Purpose
String	"Sandhya"	Text
Number	33	Numeric values
Boolean	true	True/False
Array	["Chrome", "Edge"]	Multiple values
Object	{name: "Sandhya"}	Key-value data
Any	let x: any	Any value
Null	null	Empty value
Undefined	undefined	Not assigned
Tuple	["QA", 9]	Fixed sequence
Enum	TestStatus.Passed	Named constants*/

//String
let username1: string = "Sandhya";
let application: string = "OrangeHRM";

console.log(username1);
console.log(application);

//Number

let price: number = 1500;
let experience: number = 9.5;

console.log(price);
console.log(experience);

//Boolean
let isLoggedIn1: boolean = true;
let isActive: boolean = false;

console.log(isLoggedIn1);
console.log(isActive);

//Array
let browsers: string[] = [
    "Chrome",
    "Firefox",
    "Edge"
];

console.log(browsers);
console.log(browsers[0]);


//Object
let employee: {
    name: string;
    age: number;
    department: string;
} = {
    name: "Sandhya",
    age: 33,
    department: "QA"
};

console.log(employee.name);
console.log(employee.department);

//Any
let testData: any = "Login";

testData = 100;

testData = true;

console.log(testData);

//Null
let data: null = null;
console.log(data);

//Undefined
let user: undefined = undefined;
console.log(user);


//Tuple : A tuple stores a fixed sequence of values with specific data types at each position.
let employeeDetails: [string, number, boolean] = [
    "Sandhya",
    33,
    true
];

console.log(employeeDetails[0]);
console.log(employeeDetails[1]);
console.log(employeeDetails[2]);



