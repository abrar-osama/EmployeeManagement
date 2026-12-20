const API_URL = "https://employee-management-api-ugvj.onrender.com/employees";

const employeeForm = document.getElementById("employeeForm");
const employeesList = document.getElementById("employeesList");
const viewAllButton = document.getElementById("viewAllButton");

// GET: Retrieve all employees
async function getEmployees() {
    try {
        const response = await fetch(API_URL);
        const employees = await response.json();

        displayEmployees(employees);
    } catch (error) {
        employeesList.textContent = "Could not connect to the API.";
    }
}

// Display employees on the page
function displayEmployees(employees) {
    employeesList.innerHTML = "";

    employees.forEach(employee => {
        const div = document.createElement("div");

        const info = document.createElement("p");
        info.textContent =
            `ID: ${employee.id} | Name: ${employee.name} | Department: ${employee.department}`;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => updateEmployee(employee);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteEmployee(employee.id);

        div.appendChild(info);
        div.appendChild(editButton);
        div.appendChild(deleteButton);

        employeesList.appendChild(div);
    });
}

// View All Employees button
viewAllButton.addEventListener("click", getEmployees);

// POST: Add a new employee
employeeForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const department = document.getElementById("department").value;

    try {
        const response = await fetch(API_URL);
        const employees = await response.json();

        const newId = employees.length > 0
            ? Math.max(...employees.map(emp => emp.id)) + 1
            : 1;

        const newEmployee = {
            id: newId,
            name: name,
            department: department
        };

        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newEmployee)
        });

        employeeForm.reset();
        getEmployees();

    } catch (error) {
        alert("Could not add employee.");
    }
});

// PUT: Update employee information
async function updateEmployee(employee) {
    const name = prompt("Enter new name:", employee.name);
    if (name === null) return;

    const department = prompt(
        "Enter new department:",
        employee.department
    );
    if (department === null) return;

    try {
        await fetch(`${API_URL}/${employee.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                department: department
            })
        });

        getEmployees();

    } catch (error) {
        alert("Could not update employee.");
    }
}

// DELETE: Delete an employee
async function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        getEmployees();

    } catch (error) {
        alert("Could not delete employee.");
    }
}
