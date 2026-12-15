
//constructor is a special method that gets executed automatically when an object is created.
//Access modifiers control where class properties and methods can be accessed.
//readonly means a property can be assigned only during declaration or inside the constructor. It cannot be changed afterwards.

class Employee {

    public name: string;
    private salary: number;
    protected department: string;
    readonly companyName: string;

    // Constructor
    constructor(name: string, salary: number, department: string) {
        this.name = name;
        this.salary = salary;
        this.department = department;
        this.companyName = "HCL";
    }

    // Method 1
    displayName() {
        console.log("Name:", this.name);
    }

    // Method 2
    displaySalary() {
        console.log("Salary:", this.salary);
    }

    // Method 3
    displayDepartment() {
        console.log("Department:", this.department);
    }

    // Method 4
    displayCompany() {
        console.log("Company:", this.companyName);
    }
}

// Creating object
const emp = new Employee("Sandhya", 18000, "QA");

// Calling methods
emp.displayName();
emp.displaySalary();
emp.displayDepartment();
emp.displayCompany();