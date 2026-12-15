//Enum : An enum defines a group of named constant values.

enum TestEnvironment {
    QA = "QA",
    UAT = "UAT",
    PROD = "PROD"
}

const environment: TestEnvironment = TestEnvironment.QA;

console.log(environment);


//A type system defines what kind of data a variable, function or object can accept.


let username: string = "Admin";

let age: number = 30;

console.log(username);



//An interface defines the structure of an object.
interface LoginTestData {
    username: string;
    password: string;
    expectedTitle: string;
}

const loginData: LoginTestData = {
    username: "Admin",
    password: "admin123",
    expectedTitle: "OrangeHRM"
};


 //Types (type aliases)
//A type alias allows you to define a custom type

type Browser = "Chrome" | "Firefox" | "Edge";

const browser: Browser = "Chrome";

//This is useful for restricting the values accepted by your automation framework.
