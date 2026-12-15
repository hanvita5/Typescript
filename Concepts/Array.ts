/*Method	Purpose	Returns
push()	Adds element at the end	New length
pop()	Removes last element	Removed element
map()	Transforms elements	New array
filter()	Filters matching elements	New array
find()	Finds first matching element	Element / undefined
includes()	Checks if value exists	true / false*/

//Create an array and print all values
let browsersarray: string[] = ["Chrome", "Firefox", "Edge"];

console.log(browsersarray);
console.log(browsersarray[0]);
console.log(browsersarray[1]);
console.log(browsersarray[2]);

//Add elements to an array (push)
let addtestCases: string[] = ["Login", "Logout"];

addtestCases.push("Registration");

console.log(addtestCases);

//Remove elements from an array (pop)
let fruits: string[] = ["Apple", "Banana", "Mango"];

fruits.pop();

console.log(fruits);


//map() – Transforms array elements
let mapnumbers: number[] = [10, 20, 30, 40];

let mapresult = mapnumbers.map(num => num * 2);

console.log(mapresult);

//filter() – Filters elements
let filternumbers: number[] = [10, 15, 20, 25, 30];

let filterresult = filternumbers.filter(num => num > 20);

console.log(filterresult);


//find() – Finds the first matching element
let findnumbers: number[] = [10, 20, 30, 40, 50];

let findresult = findnumbers.find(num => num > 25);

console.log(findresult);

//includes() – Checks whether a value exists
let includesbrowsersarray: string[] = ["Chrome", "Firefox", "Edge"];

let includesresult = includesbrowsersarray.includes("Chrome");

console.log(includesresult);
