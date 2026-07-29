// import Profile from "./Profile"
// import React from "react";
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

// export default function App() {
//   const [task, setTask] = useState("");
//   const [tasks, setTasks] = useState([]);

//   const addTask = () => {
//     if (task.trim() === "") return;

//     setTasks([...tasks, { text: task, completed: false }]);
//     setTask("");
//   };

//   const deleteTask = (index) => {
//     setTasks(tasks.filter((_, i) => i !== index));
//   };

//   const toggleComplete = (index) => {
//     setTasks(
//       tasks.map((item, i) =>
//         i === index ? { ...item, completed: !item.completed } : item
//       )
//     );
//   };

//   return (
//     <div style={{ maxWidth: "400px", margin: "50px auto" }}>
//       <h1>To-Do List</h1>

//       <input
//         type="text"
//         placeholder="Enter task..."
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//       />

//       <button onClick={addTask}>Add</button>

//       <ul>
//         {tasks.map((item, index) => (
//           <li key={index} style={{ marginTop: "10px" }}>
//             <span
//               onClick={() => toggleComplete(index)}
//               style={{
//                 textDecoration: item.completed ? "line-through" : "none",
//                 cursor: "pointer",
//                 marginRight: "10px"
//               }}
//             >
//               {item.text}
//             </span>

//             <button onClick={() => deleteTask(index)}>
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// setCount((prevCount) => prevCount + 1);
// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   function increase() {
//     setCount((prevCount) => prevCount + 1);
//   }

//   function decrease() {
//     setCount((prevCount) => prevCount - 1);
//   }

//   function reset() {
//     setCount(0);
//   }

//   return (
//     <div
//       style={{
//         textAlign: "center",
//         marginTop: "100px",
//         fontFamily: "Arial",
//       }}
//     >
//       <h1>React useState Example</h1>

//       <h2>{count}</h2>

//       <button onClick={increase}>➕ Increase</button>

//       <button
//         onClick={decrease}
//         style={{ marginLeft: "10px" }}
//       >
//         ➖ Decrease
//       </button>

//       <button
//         onClick={reset}
//         style={{ marginLeft: "10px" }}
//       >
//         🔄 Reset
//       </button>
//     </div>
//   );
// }
import { createContext, useContext, useEffect, useRef, useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h1>Count: {count}</h1>

//       <button onClick={() => setCount((prevCount) => prevCount + 1)}>
//         Increment
//       </button>
//     </div>
//   );
// }

// function App()
// {
//   const [count,setcount]=useState(1);
//   return (
//     <div>
// <h1> {count}</h1>
// <button onClick={()=>setcount((prev)=>prev+1)}>increment</button>

// </div>
//   );
// }

// const App=()=>{
//   const[color,setColor]=useState("green")
// return(
//    <div
//       style={{
//         backgroundColor: color,
//         height: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         gap: "10px",
//       }}
//     >
//       <button onClick={() => setColor("red")}>Red</button>

//       <button onClick={() => setColor("green")}>Green</button>

//       <button onClick={() => setColor("blue")}>Blue</button>

//       <button onClick={() => setColor("yellow")}>Yellow</button>
//     </div>
//   );
// };
// const App=()=>{
//   const[color,setColor]=useState("green")
// return(
//    <div
//       style={{
//         backgroundColor: color,
//         height: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         gap: "10px",
//       }}
//     >
//       <button onClick={() => setColor("red")}>Red</button>

//       <button onClick={() => setColor("green")}>Green</button>

//       <button onClick={() => setColor("blue")}>Blue</button>

//       <button onClick={() => setColor("yellow")}>Yellow</button>
//     </div>
//   );
// };

// import { useState } from "react";

// const App = () => {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   return (
//     <div
//       style={{
//         textAlign: "center",
//         marginTop: "100px",
//       }}
//     >
//       {isLoggedIn ? (
//         <>
//           <h1>🎉 Welcome User</h1>
//           <p>You are logged in.</p>

//           <button onClick={() => setIsLoggedIn(false)}>
//             Logout
//           </button>
//         </>
//       ) : (
//         <>
//           <h1>Please Login</h1>
//           <p>Click the button to login.</p>

//           <button onClick={() => setIsLoggedIn(true)}>
//             Login
//           </button>
//         </>
//       )}
//     </div>
//   );
// };


// const App = () => {
//   const [Login, setLogin] = useState(false);

//   return (
//   <>
//   <h1>{Login ?"Hello User":"Plese Login First"}</h1>
//   <button onClick={()=>setLogin(!Login)}>{Login ?"Log Oulout":"Plese Logout First"}</button>
//   </>
    
//   );
// };


// const App=()=>
// {
// const [name,setName]=useState("")
// function sheckvalue(event)
// {
//   setName(event.target.value);

// }
// return (
//   <div>
//   <h1>{name}</h1>
//   <input type="text" placeholder="please enter the value"
//   onChange={(e)=>sheckvalue(e)}/>
//   <button onClick={()=>setName(name)}>click</button>
// </div>
// )
// }


// import { useState } from "react";



// const App = () => {
//   const [email,setName] = useState("");
//   const [name,setName] = useState("");
//   const [data,setName] = useState("");
//   const [emailData,setName] = useState("");

//   function checkValue(event) {
//     setName(event.target.value);
//   }
//   function checkEmail(event) {
//     setEmail(event.target.value);
//   }
//   function displatData()
//   {
//     setData(name);
//     setEmailData(email);
//   }

//   return (
//     <div>
//       <h1>name{name}</h1>
//       <h1>email{emailData}</h1>

//       <input
//         type="text"
//         placeholder="Please enter the value"
//         onChange={checkValue}  value="name"
//       />

//       <input
//         type="text"
//         placeholder="Please enter the value"
//         onChange={checkEmail}
//         value="email"
//       />

//       <button onClick={() => displatData()}>
//         Click
//       </button>
//     </div>
//   );
// };


// const App=()=>
// {
//   let [formData,setFormData]=useState(
//     {
//       firstName:"",
//       email:"",
//       password:"",
//       phone:""
//     }
//   ) 
//   function handleData(e)
//    {
//     let  {name,value}=e.target
//  setFormData({...formData,[name]:value})
//   } 


// function showData()
// {
//   console.log(formData);
// }
// return(
//   <>
//   <input type="text"
//   name="firstName"
//   placeholder="Enter Name"
//   onChange={handleData}
//   value={formData,firstName}
//   >
//     <br></br>
//   </input>
  

//   <input type="text"
//   name="email"
//   placeholder="Enter Name"
//   onChange={handleData}
//   value={formData,email}
//   >
//     <br></br>
//   </input>
  
  
//   <input type="text"
//   name="password"
//   placeholder="Enter Name"
//   onChange={handleData}
//   value={formData,password}
//   >
//     <br></br>
//   </input>
  

//   <input type="text"
//   name="phone"
//   placeholder="Enter Name"
//   onChange={handleData}
//   value={formData,phone}
//   >
//     <br></br>
//   </input>
  

//   </>
// )
// }










//text dropdown form pura









// import { useState } from "react";

// const App = () => {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     email: "",
//     password: "",
//     phone: "",
//   });

//   function handleData(e) {
//     const { name, value } = e.target;

//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   }

//   function showData() {
//     console.log(formData);
//   }

//   return (
//     <>
//       <input
//         type="text"
//         name="firstName"
//         placeholder="Enter Name"
//         onChange={handleData}
//         value={formData.firstName}
//       />
//       <br />

//       <input
//         type="email"
//         name="email"
//         placeholder="Enter Email"
//         onChange={handleData}
//         value={formData.email}
//       />
//       <br />

//       <input
//         type="password"
//         name="password"
//         placeholder="Enter Password"
//         onChange={handleData}
//         value={formData.password}
//       />
//       <br />

//       <input
//         type="text"
//         name="phone"
//         placeholder="Enter Phone"
//         onChange={handleData}
//         value={formData.phone}
//       />
//       <br />

//       <button onClick={showData}>Submit</button>
//     </>
//   );
// };

// export default App;









// const App = () => {
//   const [input, setName] = useState("");
//   const [name, setName] = useState("");

//   function checkValue(event) {
//     setName(event.target.value);
//   }

// return (
//     <div>
//       <h1>{name}</h1>

//       <input
//         type="text"
//         placeholder="Please enter the value"
//         onChange={checkValue}
//       />

//       <button onClick={() => setName(input)}>
//         Click
//       </button>
//     </div>

//   );
// };

// const App = () => {
//   const [input, setName] = useState("");
//   const [name, setName] = useState("");

//   function checkValue(event) {
//     setName(event.target.value);
//   }

//   return (
//     <div>
//       <h1>{name}</h1>

//       <input
//         type="text"
//         placeholder="Please enter the value"
//         onChange={checkValue}
//       />

//       <button onClick={() => setName(input)}>
//         Click
//       </button>
//     </div>

//   );
// };


// const App()



// export default App;


// export default App;



// function P()
// {
//   const []
// }
// export default App;
// export default App;

// export default App  //eport krna padega 

// import { useState } from "react";

// function App() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     age: "",
//     phone: "",
//     website: "",
//     search: "",
//     dob: "",
//     time: "",
//     color: "#0000ff",
//     range: 50,
//     gender: "",
//     country: "",
//     city: [],
//     about: "",
//     agree: false,
//     file: null,
//     hidden: "React123"
//   });

//   function handleChange(e) {
//     const { name, value, type, checked, files, options } = e.target;

//     if (type === "checkbox") {
//       setFormData({
//         ...formData,
//         [name]: checked
//       });
//     } else if (type === "file") {
//       setFormData({
//         ...formData,
//         file: files[0]
//       });
//     } else if (e.target.multiple) {
//       const values = [];
//       for (let i = 0; i < options.length; i++) {
//         if (options[i].selected) {
//           values.push(options[i].value);
//         }
//       }

//       setFormData({
//         ...formData,
//         [name]: values
//       });
//     } else {
//       setFormData({
//         ...formData,
//         [name]: value
//       });
//     }
//   }

//   function handleSubmit(e) {
//     e.preventDefault();
//     console.log(formData);
//     alert("Form Submitted Successfully");
//   }

//   function handleReset() {
//     setFormData({
//       name: "",
//       email: "",
//       password: "",
//       age: "",
//       phone: "",
//       website: "",
//       search: "",
//       dob: "",
//       time: "",
//       color: "#0000ff",
//       range: 50,
//       gender: "",
//       country: "",
//       city: [],
//       about: "",
//       agree: false,
//       file: null,
//       hidden: "React123"
//     });
//   }

//   return (
//     <div style={{ width: "600px", margin: "20px auto" }}>
//       <h1>Complete React Form</h1>

//       <form onSubmit={handleSubmit} onReset={handleReset}>

//         <input
//           type="text"
//           name="name"
//           placeholder="Name"
//           value={formData.name}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <input
//           type="number"
//           name="age"
//           placeholder="Age"
//           value={formData.age}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <input
//           type="tel"
//           name="phone"
//           placeholder="Phone"
//           value={formData.phone}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <input
//           type="url"
//           name="website"
//           placeholder="Website"
//           value={formData.website}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <input
//           type="search"
//           name="search"
//           placeholder="Search"
//           value={formData.search}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <label>Date : </label>

//         <input
//           type="date"
//           name="dob"
//           value={formData.dob}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <label>Time : </label>

//         <input
//           type="time"
//           name="time"
//           value={formData.time}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <label>Color : </label>

//         <input
//           type="color"
//           name="color"
//           value={formData.color}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <label>Range : {formData.range}</label>

//         <br />

//         <input
//           type="range"
//           name="range"
//           min="0"
//           max="100"
//           value={formData.range}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <h3>Gender</h3>

//         <label>
//           <input
//             type="radio"
//             name="gender"
//             value="Male"
//             onChange={handleChange}
//           />
//           Male
//         </label>

//         <label style={{ marginLeft: "20px" }}>
//           <input
//             type="radio"
//             name="gender"
//             value="Female"
//             onChange={handleChange}
//           />
//           Female
//         </label>

//         <br /><br />

//         <label>
//           <input
//             type="checkbox"
//             name="agree"
//             checked={formData.agree}
//             onChange={handleChange}
//           />
//           I Agree
//         </label>

//         <br /><br />

//         <select
//           name="country"
//           value={formData.country}
//           onChange={handleChange}
//         >
//           <option value="">Select Country</option>
//           <option>India</option>
//           <option>USA</option>
//           <option>Canada</option>
//         </select>

//         <br /><br />

//         <select
//           multiple
//           name="city"
//           value={formData.city}
//           onChange={handleChange}
//         >
//           <option>Delhi</option>
//           <option>Mumbai</option>
//           <option>Pune</option>
//           <option>Jaipur</option>
//         </select>

//         <br /><br />

//         <textarea
//           rows="5"
//           cols="40"
//           name="about"
//           placeholder="About Yourself"
//           value={formData.about}
//           onChange={handleChange}
//         />

//         <br /><br />

//         <input
//           type="file"
//           name="file"
//           onChange={handleChange}
//         />

//         <br /><br />

//         <input
//           type="hidden"
//           name="hidden"
//           value={formData.hidden}
//         />

//         <button type="submit">
//           Submit
//         </button>

//         <button
//           type="reset"
//           style={{ marginLeft: "10px" }}
//         >
//           Reset
//         </button>

//       </form>

//       <hr />

//       <h2>Live Data</h2>

//       <pre>{JSON.stringify(formData, null, 2)}</pre>

//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   const [formData, setFormData] = useState({
//     name: "",
//     password: "",
//     phone: "",
//     city: "",
//     gender: "",
//     hobbies: [],
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     if (type === "checkbox") {
//       if (checked) {
//         setFormData({
//           ...formData,
//           hobbies: [...formData.hobbies, value],
//         });
//       } else {
//         setFormData({
//           ...formData,
//           hobbies: formData.hobbies.filter((item) => item !== value),
//         });
//       }
//     } else {
//       setFormData({
//         ...formData,
//         [name]: value,
//       });
//     }
//   };

//   const handleSubmit = () => {
//     console.log(formData);
//   };

//   return (
//     <div>
//       <h1>Registration Form</h1>

//       <input
//         type="text"
//         name="name"
//         placeholder="Enter Name"
//         value={formData.name}
//         onChange={handleChange}
//       />

//       <br />
//       <br />

//       <input
//         type="password"
//         name="password"
//         placeholder="Enter Password"
//         value={formData.password}
//         onChange={handleChange}
//       />

//       <br />
//       <br />

//       <input
//         type="tel"
//         name="phone"
//         placeholder="Enter Phone Number"
//         value={formData.phone}
//         onChange={handleChange}
//       />

//       <br />
//       <br />

//       <select
//         name="city"
//         value={formData.city}
//         onChange={handleChange}
//       >
//         <option value="">Select City</option>
//         <option value="Delhi">Delhi</option>
//         <option value="Mumbai">Mumbai</option>
//         <option value="Noida">Noida</option>
//       </select>

//       <br />
//       <br />

//       <label>
//         <input
//           type="radio"
//           name="gender"
//           value="Male"
//           checked={formData.gender === "Male"}
//           onChange={handleChange}
//         />
//         Male
//       </label>

//       <label>
//         <input
//           type="radio"
//           name="gender"
//           value="Female"
//           checked={formData.gender === "Female"}
//           onChange={handleChange}
//         />
//         Female
//       </label>

//       <br />
//       <br />

//       <label>
//         <input
//           type="checkbox"
//           name="hobbies"
//           value="Cricket"
//           checked={formData.hobbies.includes("Cricket")}
//           onChange={handleChange}
//         />
//         Cricket
//       </label>

//       <label>
//         <input
//           type="checkbox"
//           name="hobbies"
//           value="Football"
//           checked={formData.hobbies.includes("Football")}
//           onChange={handleChange}
//         />
//         Football
//       </label>

//       <label>
//         <input
//           type="checkbox"
//           name="hobbies"
//           value="Coding"
//           checked={formData.hobbies.includes("Coding")}
//           onChange={handleChange}
//         />
//         Coding
//       </label>

//       <br />
//       <br />

//       <button onClick={handleSubmit}>Submit</button>
//     </div>
//   );
// }

// export default App;


// const App=()=>
// {
//   useEffect(()=>{
//     console.log("useEffect hook call");
    
//   })
//   console.log("component render");
// return(
//   <>
//   {console.log("html render")}
//   <h1>App works</h1>
//   <button onClick={increment}>increment</button>
//   </>
// )
// }

// const App=()=>
// {
//  const [count,setCount]=useState(0)
//  const [desc,setDesc]=useState(10)


//   useEffect(()=>{
//     console.log("useEffect hook call");
    
//   },[count])
//   console.log("component render");
// function increment()
// {
//   setCount(count+1)
// }
//   return(
//   <>
  
//   {
//   console.log("html render")}
//   <h1>count:{count}</h1>
//   <h1>Descrement:{desc}</h1>
//   {
// console.log("html print")
//   }
//   <button onClick={increment}>increment</button>
//   <button onClick={()=>setDesc(dec-1)}>Descrement</button>
 
 
 
//   </>
// )
// }

// const App=()=>
// {
//  const [count,setCount]=useState(0)
//  const [desc,setDesc]=useState(10)
// const [data,set]

//   useEffect(()=>{
//     console.log("useEffect hook call");
    
//   },[count])
//   console.log("component render");
// function increment()
// {
//   setCount(count+1)
// }
//   return(
//   <>
  
//   {
//   console.log("html render")}
//   <h1>count:{count}</h1>
//   <h1>Descrement:{desc}</h1>
//   {
// console.log("html print")
//   }
//   <button onClick={increment}>increment</button>
//   <button onClick={()=>setDesc(dec-1)}>Descrement</button>
 
 
 
//   </>
// )
// }
// import { useEffect, useState } from "react";

// const App = () => {
//   const [count, setCount] = useState(0);
//   const [desc, setDesc] = useState(10);
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     console.log("useEffect hook call");

//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => response.json())
//       .then((result) => {
//         console.log(result);
//         setData(result);
//       });
//   }, []);

//   console.log("Component Render");

//   function increment() {
//     setCount(count + 1);
//   }

//   return (
//     <>
//       {console.log("HTML Render")}
// // {/* 
//       <h1>Count : {count}</h1>
//       <h1>Decrement : {desc}</h1>

//       <button onClick={increment}>Increment</button>

//       <button onClick={() => setDesc(desc - 1)}>
//         Decrement
//       </button>

//       <hr />

//       <h2>User List</h2> */}
// // {/* 
//       {data.map((user) => (
//         <div key={user.id}>
//           <h3>{user.name}</h3>
//           <p>{user.email}</p>
//         </div>
//       ))}
//     </>
//   );
// }; 
// */}

// // export default App;


import React from "react";

// const data=createContext()
// const App=()=>{

// let name=useContext(data)
// return
// (
// <>

// <data.Provider value={name}>

// </data.Provider>
// <ChildA/>
// </>
// )
// }

// const App=()=>
// {
// const [inc,setInc]=useState(0)
// const [inc,setDec]=useState(20)

// console.log("component render");
// let multiplication=useMemo(function multiply()
// {
// console.log("multifunction ");
// return inc*2
// },[inc,dec])

// function multiply()
// {
//     console.log("multiply function render");
//     return inc*2
// }

// return(
//     <>
//     {  multiplication()}

// <button onClick={()=>setInc(inc+1)}> Increment</button>
// <h1>inc</h1>
// <button onClick={()=>setDec(dec+1)}> decrement</button>
// <h1>{dec}</h1>
//     </>
// )
// }
// export default App;
// export {data}

// const Users=()=>
// {
//     let params=useParams()
//     console.log(params);
    
// }
// return (
//     <div>
//         <h1>Hello User- {params.firstName}</h1>
//     </div>
// )

// Navbar.jsx
{/* <Link to='/'>Home</Link>
<Link to='/contact'>Home</Link>
<Link to='/about'>Home</Link>
<Link to='/user/dhruv'>Home</Link> */}

// App.jsx

// <BrowserRouter>

// <Navbar/>

// <Routes>
//     <Route path='/' element ={<Home/>}/>
//     <Route path='/' element ={<Home/>}/>
//     <Route path='/' element ={<Home/>}/>
//     <Route path='/' element ={<Home/>}/>

// </Routes>


// const App=()=>
// {
//     let inputRef=useRef(null)
//     function handleData()
//     {
//         inputRef.current.style.color="blue"
//     }
// }

// return(
//     <>
//     <input type="text" ref={inputRef}/>
// <button onClick={handleData}>click me</button>

//     </>
// )





// import Profile from "./Profile";

// function App() {
//   let subjectData = "MERN";

//   function counter() {
//     console.log("Button Clicked");
//   }

//   return (
//     <>
//       <Profile
//         name="Manas"
//         age="21"
//         subject={subjectData}
//       />

//       <h1 style={{ color: "red", backgroundColor: "white" }}>
//         Hello {4 + 4}
//       </h1>

//       <button onClick={counter}>
//         Click Me
//       </button>
//     </>
//   );
// }










// function App()
// {
//   return (
//     <BrowserRouter>
//     <Routes>
//  <Route path="/"
// element={<Login/>}
// />

// <Routes>
// <Route path="/"
// element={<Login/>}
// />
// </Routes>
// </BrowserRouter>
//     )
//   }

// export default App;