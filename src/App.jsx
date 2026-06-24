// import Profile from "./Profile"
import React from "react";
// import "./App.css";
// function App()
// {
//   // return <h1>Hello world</h1>

// let subjetdata="mern";
// function counter()
// {
//   console.log("function triger");
  
// }
// return (

//   // <h1>hello</h1>,
//   // <h4>hello23</h4>
// //centectic suger form
// <>
// <Profile   name="manas" age="21" subject={subjetdata}/>
//   <h1 style={{color:"red",backgroundColor:"white"}}>Hello{4+4}</h1>
//   <h1>Hello</h1>
// <button onClick={()=>counter()}>Click Me</button>

// </>
// )
// };

// import  from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    setTasks(
      tasks.map((item, i) =>
        i === index ? { ...item, completed: !item.completed } : item
      )
    );
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h1>To-Do List</h1>

      <input
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((item, index) => (
          <li key={index} style={{ marginTop: "10px" }}>
            <span
              onClick={() => toggleComplete(index)}
              style={{
                textDecoration: item.completed ? "line-through" : "none",
                cursor: "pointer",
                marginRight: "10px"
              }}
            >
              {item.text}
            </span>

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}


export default App  //eport krna padega 

