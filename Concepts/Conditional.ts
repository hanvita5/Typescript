//if statement

let marks1: number = 75;

if (marks1 >= 50) {
    console.log("Pass");
}


//if...else statement
let marks2: number = 45;
if (marks2 >= 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}

//Nested if...else statement
let marks3: number = 85;

if (marks3 >= 90) {
    console.log("Grade A");
} else if (marks3 >= 75) {
    console.log("Grade B");
} else if (marks3 >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

//switch statement
let browser1: string = "Chrome";

switch (browser) {
    case "Chrome":
        console.log("Launching Chrome browser");
        break;

    case "Firefox":
        console.log("Launching Firefox browser");
        break;

    case "Edge":
        console.log("Launching Edge browser");
        break;

    default:
        console.log("Browser not supported");
}