//Regular function

function addNumbers(a: number, b: number): number {
    return a + b;
}

let result = addNumbers(10, 20);

console.log(result); // 30


//Arrow function

//Add two numbers
const addNumbers1 = (a: number, b: number): number => {
    return a + b;
};

console.log("Addition:", addNumbers(10, 20));

//Multiply two numbers

const multiplyNumbers = (a: number, b: number): number => {
    return a * b;
};

let result1 = multiplyNumbers(10, 20);

console.log(result1); // 200

//Check whether a number is even or odd

const checkEvenOdd = (num: number): string => {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }       
};

let result2 = checkEvenOdd(10);
console.log(result2); // Even

//Validate username and password

const validateLogin = (username: string, password: string): boolean => {
    return username === "Admin" && password === "admin123";
};

console.log(validateLogin("Admin", "admin123"));
console.log(validateLogin("Admin", "wrong123"));

//Calculate total price

const calculatePrice = (price: number, quantity: number): number => {
    return price * quantity;
};

console.log("Total Price:", calculatePrice(500, 3));



