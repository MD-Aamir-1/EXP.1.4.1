const fs = require("fs");
const readline = require("readline");

const file = "employees.json";
let employees = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : [];

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const save = () => fs.writeFileSync(file, JSON.stringify(employees, null, 2));

function menu() {
  console.log("\nEmployee Management System");
  console.log("1. Add Employee");
  console.log("2. List Employees");
  console.log("3. Update Employee");
  console.log("4. Delete Employee");
  console.log("5. Exit");

  rl.question("Select an option: ", c => {
    if (c == "1") add();
    else if (c == "2") list();
    else if (c == "3") update();
    else if (c == "4") remove();
    else rl.close();
  });
}

function add() {
  rl.question("Employee Name: ", name => {
    rl.question("Position: ", pos => {
      rl.question("Salary: ", sal => {
        employees.push({ id: Date.now(), name, pos, sal });
        save();
        console.log("Employee added successfully!");
        menu();
      });
    });
  });
}

function list() {
  console.log("\nEmployee List:");
  employees.forEach(e =>
    console.log(`ID: ${e.id}, Name: ${e.name}, Position: ${e.pos}, Salary: $${e.sal}`)
  );
  console.log(`Total employees: ${employees.length}`);
  menu();
}

function update() {
  rl.question("Enter Employee ID to update: ", id => {
    let e = employees.find(x => x.id == id);

    if (!e) {
      console.log("Employee not found");
      return menu();
    }

    rl.question("New Name: ", name => {
      rl.question("New Position: ", pos => {
        rl.question("New Salary: ", sal => {

          if (name) e.name = name;
          if (pos) e.pos = pos;
          if (sal) e.sal = sal;

          save();
          console.log("Employee updated successfully!");
          menu();
        });
      });
    });
  });
}

function remove() {
  rl.question("Enter Employee ID to delete: ", id => {
    employees = employees.filter(e => e.id != id);
    save();
    console.log("Employee deleted successfully!");
    menu();
  });
}

menu();