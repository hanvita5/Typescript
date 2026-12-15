
//Inheritance allows one class to reuse properties and methods from another class.

// Parent class
class Employee1 {

    constructor(public name: string, protected department: string) {}

    displayName() {
        console.log("Employee Name:", this.name);
    }

    displayDepartment() {
        console.log("Department:", this.department);
    }
}

// Child class
class QAEngineer extends Employee1 {

    displayRole() {
        console.log("Role: QA Engineer");
    }

    displaySkill() {
        console.log("Skill: Playwright with TypeScript");
    }
}

// Creating child class object
const qa = new QAEngineer("Sandhya", "Testing");

// Calling parent class methods
qa.displayName();
qa.displayDepartment();

// Calling child class methods
qa.displayRole();
qa.displaySkill();