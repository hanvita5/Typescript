//for loop
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

//while loop
let j: number = 1;

while (j <= 5) {
    console.log(j);
    j++;
}


//do...while loop
let k: number = 1;

do {
    console.log(k);
    k++;
} while (k <= 5);

//for...of loop
let numbers: number[] = [1, 2, 3, 4, 5];    

for (let n of numbers) {
    console.log(n);
}

//forEach() method
let testCases: string[] = [
    "Login",
    "Search",
    "Logout"
];

testCases.forEach((testCase) => {
    console.log(testCase);
});