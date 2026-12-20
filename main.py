
from fastapi import FastAPI

app = FastAPI()

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "https://abrar-osama.github.io"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

employees = [
    {"id": 1, "name": "Abrar", "department": "IT"},
    {"id": 2, "name": "Ahmed", "department": "HR"}
]

@app.get("/employees")
def get_employees():
    return employees

@app.get("/employees/{employee_id}")
def get_employee(employee_id: int):

    for employee in employees:
        if employee["id"] == employee_id:
            return employee

    return {"message": "Employee not found"}

@app.post("/employees")
def add_employee(employee: dict):
    employees.append(employee)

    return {
        "message": "Employee added successfully",
        "employee": employee
    }


@app.put("/employees/{employee_id}")
def update_employee(employee_id: int, updated_employee: dict):

    for employee in employees:
        if employee["id"] == employee_id:

            employee["name"] = updated_employee["name"]
            employee["department"] = updated_employee["department"]

            return {
                "message": "Employee updated successfully",
                "employee": employee
            }

    return {"message": "Employee not found"}

@app.delete("/employees/{employee_id}")
def delete_employee(employee_id: int):

    for employee in employees:
        if employee["id"] == employee_id:

            employees.remove(employee)

            return {
                "message": "Employee deleted successfully",
                "employee": employee
            }

    return {"message": "Employee not found"}
