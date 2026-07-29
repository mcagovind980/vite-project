import React, { useReducer, useState } from "react";

const ACTIONS = {
  ADD_EMPLOYEE: "ADD_EMPLOYEE",
  DELETE_EMPLOYEE: "DELETE_EMPLOYEE",
  UPDATE_EMPLOYEE: "UPDATE_EMPLOYEE",
  TOGGLE_STATUS: "TOGGLE_STATUS",
  INCREASE_SALARY: "INCREASE_SALARY",
  SET_FILTER: "SET_FILTER",
};

const initialState = {
  employees: [
    {
      id: 1,
      name: "John",
      department: "IT",
      salary: 50000,
      active: true,
    },
    {
      id: 2,
      name: "Emma",
      department: "HR",
      salary: 45000,
      active: false,
    },
  ],
  filter: "All",
};

function reducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_EMPLOYEE:
      return { ...state,employees: [...state.employees, action.payload],};

    case ACTIONS.DELETE_EMPLOYEE:
      return {
        ...state,
        employees: state.employees.filter(
          (emp) => emp.id !== action.payload
        ),
      };

    case ACTIONS.TOGGLE_STATUS:
      return {
        ...state,
        employees: state.employees.map((emp) =>
          emp.id === action.payload
            ? { ...emp, active: !emp.active }
            : emp
        ),
      };

    case ACTIONS.INCREASE_SALARY:
      return {
        ...state,
        employees: state.employees.map((emp) =>
          emp.id === action.payload.id
            ? {
                ...emp,
                salary: emp.salary + action.payload.amount,
              }
            : emp
        ),
      };

    case ACTIONS.UPDATE_EMPLOYEE:
      return {
        ...state,
        employees: state.employees.map((emp) =>
          emp.id === action.payload.id
            ? { ...emp, ...action.payload }
            : emp
        ),
      };

    case ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: action.payload,
      };

    default:
      return state;
  }
}

 function Emps() 
    {
  const [state, dispatch] = useReducer(reducer, initialState);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");

  const [editId, setEditId] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !department || !salary) return;

    if (editId) {
      dispatch({
        type: ACTIONS.UPDATE_EMPLOYEE,
        payload: {
          id: editId,
          name,
          department,
          salary: Number(salary),
        },
      });

      setEditId(null);
    }
     else {
      dispatch({
        type: ACTIONS.ADD_EMPLOYEE,
        payload: {
          id: Date.now(),
          name,
          department,
          salary: Number(salary),
          active: true,
        },
      });
    }

    setName("");
    setDepartment("");
    setSalary("");
  }

  function editEmployee(emp) {
    setEditId(emp.id);
    setName(emp.name);
    setDepartment(emp.department);
    setSalary(emp.salary);
  }

  const filteredEmployees = state.employees.filter((emp) => {
    if (state.filter === "Active") return emp.active;
    if (state.filter === "Inactive") return !emp.active;
    return true;
  });

  const totalSalary = state.employees.reduce(
    (sum, emp) => sum + emp.salary,
    0
  );

  const activeCount = state.employees.filter(
    (emp) => emp.active
  ).length;

  const inactiveCount = state.employees.filter(
    (emp) => !emp.active
  ).length;

  return (
    <div className="container">

      <h1>Employee Management System</h1>

      <form onSubmit={handleSubmit} className="form">

        <input
          type="text"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <input
          type="number"
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <button>
          {editId ? "Update Employee" : "Add Employee"}
        </button>

      </form>

      <div className="filter">

        <button
          onClick={() =>
            dispatch({
              type: ACTIONS.SET_FILTER,
              payload: "All",
            })
          }
        >
          All
        </button>

        <button
          onClick={() =>
            dispatch({
              type: ACTIONS.SET_FILTER,
              payload: "Active",
            })
          }
        >
          Active
        </button>

        <button
          onClick={() =>
            dispatch({
              type: ACTIONS.SET_FILTER,
              payload: "Inactive",
            })
          }
        >
          Inactive
        </button>

      </div>

      {filteredEmployees.map((emp) => (
        <div className="card" key={emp.id}>

          <h2>{emp.name}</h2>

          <p>
            <b>Department:</b> {emp.department}
          </p>

          <p>
            <b>Salary:</b> ₹{emp.salary}
          </p>

          <p>
            <b>Status:</b>{" "}
            {emp.active ? "Active" : "Inactive"}
          </p>

          <div className="buttons">

            <button
              onClick={() =>
                dispatch({
                  type: ACTIONS.DELETE_EMPLOYEE,
                  payload: emp.id,
                })
              }
            >
              Delete
            </button>

            <button onClick={() => editEmployee(emp)}>
              Edit
            </button>

            <button
              onClick={() =>
                dispatch({
                  type: ACTIONS.INCREASE_SALARY,
                  payload: {
                    id: emp.id,
                    amount: 5000,
                  },
                })
              }
            >
              +5000 Salary
            </button>

            <button
              onClick={() =>
                dispatch({
                  type: ACTIONS.TOGGLE_STATUS,
                  payload: emp.id,
                })
              }
            >
              Toggle
            </button>

          </div>

        </div>
      ))}

      <div className="summary">

        <h3>Total Employees : {state.employees.length}</h3>

        <h3>Active Employees : {activeCount}</h3>

        <h3>Inactive Employees : {inactiveCount}</h3>

        <h3>Total Salary : ₹{totalSalary}</h3>

      </div>

    </div>
  );
}
export default Emps




// Govind Kumar
// 17:22 (0 minutes ago)
// to me

// Project Task: Employee Management System
// Problem Statement

// Create an Employee Management System using React's useReducer Hook.

// The application should manage employees without using useState for the employee data. All state updates must happen through dispatch() and the reducer.

// Requirements
// Initial State
// const initialState = {
//   employees: [
//     {
//       id: 1,
//       name: "John",
//       department: "IT",
//       salary: 50000,
//       active: true
//     },
//     {
//       id: 2,
//       name: "Emma",
//       department: "HR",
//       salary: 45000,
//       active: false
//     }
//   ],
//   filter: "All"
// };
// Task 1 – Add Employee

// Create a form with:

// Employee Name
// Department
// Salary

// Clicking Add Employee should dispatch:

// dispatch({
//     type: "ADD_EMPLOYEE",
//     payload: {
//         id: Date.now(),
//         name,
//         department,
//         salary,
//         active: true
//     }
// });

// Reducer should add the employee.

// Task 2 – Delete Employee

// Each employee card should have a Delete button.

// Dispatch:

// dispatch({
//     type: "DELETE_EMPLOYEE",
//     payload: employee.id
// });

// Reducer removes that employee.

// Task 3 – Toggle Status

// Each employee has an Active/Inactive status.

// Click button:

// Active → Inactive

// Inactive → Active

// Dispatch:

// dispatch({
//     type: "TOGGLE_STATUS",
//     payload: employee.id
// });

// Reducer should update only that employee.

// Task 4 – Increase Salary

// Each employee has

// +5000 Salary

// Button.

// Dispatch

// dispatch({
//     type: "INCREASE_SALARY",
//     payload: {
//         id: employee.id,
//         amount: 5000
//     }
// });

// Reducer updates salary.

// Task 5 – Update Employee

// Create an Edit button.

// After editing,

// Dispatch

// dispatch({
//     type: "UPDATE_EMPLOYEE",
//     payload: {
//         id: employee.id,
//         name: "Alex",
//         department: "Marketing",
//         salary: 70000
//     }
// });

// Reducer updates only that employee.

// Task 6 – Filter

// Buttons

// All

// Active

// Inactive

// Dispatch

// dispatch({
//     type: "SET_FILTER",
//     payload: "Active"
// });

// Reducer changes filter.

// Display employees based on filter.

// Task 7 – Total Salary

// Display

// Total Salary :

// using

// reduce()

// Example

// John 50000

// Emma 45000

// Alex 60000

// Total = 155000
// Task 8 – Employee Count

// Show

// Total Employees

// Active Employees

// Inactive Employees
// UI Example
// ---------------------------------------

// Employee Management

// Name: __________

// Department: ________

// Salary: _________

// [ Add Employee ]

// ---------------------------------------

// John

// IT

// Salary : 50000

// Status : Active

// [Delete]

// [Edit]

// [+5000 Salary]

// [Toggle]

// ---------------------------------------

// Emma

// HR

// Salary : 45000

// Status : Inactive

// [Delete]

// [Edit]

// [+5000 Salary]

// [Toggle]

// ---------------------------------------

// Filter

// (All)

// (Active)

// (Inactive)

// ---------------------------------------

// Total Employees : 5

// Active : 3

// Inactive : 2

// Total Salary : 240000

// ---------------------------------------
// Action Types
// const ACTIONS = {
//     ADD_EMPLOYEE: "ADD_EMPLOYEE",
//     DELETE_EMPLOYEE: "DELETE_EMPLOYEE",
//     UPDATE_EMPLOYEE: "UPDATE_EMPLOYEE",
//     TOGGLE_STATUS: "TOGGLE_STATUS",
//     INCREASE_SALARY: "INCREASE_SALARY",
//     SET_FILTER: "SET_FILTER"
// }; solve it with proper code