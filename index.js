const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let employees = [];

function showMenu() {
  console.log("\nEmployee Management System");
  console.log("1. Add Employee");
  console.log("2. List Employees");
  console.log("3. Update Employee");
  console.log("4. Delete Employee");
  console.log("5. Exit");

  rl.question("Select an option: ", handleMenu);
}

function handleMenu(option) {
  switch (option) {
    case "1":
      addEmployee();
      break;

    case "2":
      listEmployees();
      break;

    case "3":
      updateEmployee();
      break;

    case "4":
      deleteEmployee();
      break;

    case "5":
      console.log("Exiting program...");
      rl.close();
      break;

    default:
      console.log("Invalid option. Try again.");
      showMenu();
  }
}

function addEmployee() {
  rl.question("Employee Name: ", (name) => {
    rl.question("Position: ", (position) => {
      rl.question("Salary: ", (salary) => {

        if (!name || !position || isNaN(salary)) {
          console.log("Invalid input. Please try again.");
          showMenu();
          return;
        }

        const employee = {
          id: Date.now(),
          name: name,
          position: position,
          salary: parseFloat(salary)
        };

        employees.push(employee);

        console.log("Employee added successfully!");
        showMenu();
      });
    });
  });
}

function listEmployees() {
  console.log("\nEmployee List:");

  if (employees.length === 0) {
    console.log("No employees found.");
  } else {
    employees.forEach(emp => {
      console.log(
        `ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: $${emp.salary}`
      );
    });
  }

  console.log(`Total employees: ${employees.length}`);
  showMenu();
}

function updateEmployee() {
  rl.question("Enter Employee ID to update: ", (id) => {

    const employee = employees.find(emp => emp.id == id);

    if (!employee) {
      console.log("Employee not found.");
      showMenu();
      return;
    }

    rl.question("New Name: ", (name) => {
      rl.question("New Position: ", (position) => {
        rl.question("New Salary: ", (salary) => {

          if (name) employee.name = name;
          if (position) employee.position = position;
          if (!isNaN(salary)) employee.salary = parseFloat(salary);

          console.log("Employee updated successfully!");
          showMenu();
        });
      });
    });
  });
}

function deleteEmployee() {
  rl.question("Enter Employee ID to delete: ", (id) => {

    const index = employees.findIndex(emp => emp.id == id);

    if (index === -1) {
      console.log("Employee not found.");
    } else {
      employees.splice(index, 1);
      console.log("Employee deleted successfully!");
    }

    showMenu();
  });
}

showMenu();