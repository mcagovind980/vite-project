import React, { createContext, useRef, useEffect, useState } from "react";
import App2 from "./App2.jsx"
// import { createRoot } from "react-dom/client";

// function Car(Props)
// {
//     return(
//         <>    
//             <h2>I am  a Car {Props.brand}</h2>

//         </>

//     );
// }
// function Garage()
// {
//     return(
//         <>
//         <h1>Who lives in my Garage</h1>
//         <Car  brand="bmw"/>
//         <Car/>
//         </>
//     )
// }


// class Car extends React.Component
// {
// constructor(){
// super();
// this.state={color:"red"};



// }
// render() 
// {
// return (

// <>

// <h2>Hello</h2>
// </>
// )

// }
// }



// export default Car
// export default Garage



// function Car({carInfo})
// {


// const carInfo={
//     name:"ford",
//     model:"mustering",
//     color:"red",
//     year:2013
// }


// return ( <>
// <h1>i am name{carInfo.name}</h1>
// </>   
// )
// }

// export default Car

// import Car from "./Car";

// function Car(props)
// {
//     return(<>
//     <h1>Car Details </h1>
//     <h2>Car Details Name:{props.carInfo.name} </h2>
//     </>)
// }

// function App() {
//   const carInfo = {
//     name: "Ford",
//     model: "Mustang",
//     color: "Red",
//     year: 2013,
//   };

//   return (
//     <>
//       <Car carInfo={carInfo} />
//     </>
//   );
// }

// export default App;



// function Car(p)
// {
//     return (
// <h1>h {p.carInfor.brand}</h1>
//     )
// }

// function App(){

//     const carInfor={
// name:"gk",
// brand:"ramd"

//     }
//     return(<>
//     <Car carInfor={carInfor}/>
//     </>)
// }

// function Car({brand,model,...rest}) {
    
// return (
// <>
//     <h2>I love my {brand} { model}</h2>
// </>)

// }
// function App()
// {
//     return(<>
//     <Car brand="ford" model="mustang"/>
    
//     </>)
// }
// export default App

// function Son(props) {
    
// return (
// <>
// <div style={{color:"red"}}>
//     <h2>I love my</h2>

//     <div>{props.children}</div>
// </div>
// </>)

// }
// function Beti(props)
// {
// const {brand,model}=props;

//     return(<>
//     <div style={{background:"green"}}>
// <h2>h</h2>
// <div>{props.children}</div>
//     </div>

    
//     </>)
// }
// function Prents()
// {
//     return(<>
//     <div>
// <h1>my two children </h1>
// <Son>
// <p>this is son</p>
// </Son>
// <Beti>
// <p>
// this is my beti who is very honest


// </p>



// </Beti>
//     </div>
    
    
    
    
//     </>)
// }


// export default FootBall




// function FootBall()
// {
//     const shoot=()=>
//         {
//         alert("Great shot")
//     }
//     return (
//         <button onClick={shoot}>take ths shoot of this button </button>
//     )
// }


// function FootBall()
// {
//     const shoot=(a)=>
//     {
// alert(a)
//     }
//     return (

//         <button onClick={()=>shoot("Goal")}>take</button>
//     )
// }

// function FootBall()
// {
//     const shoot=()=>
//     {
//         alert("shot hit by Govind")
//     }
    


// return(<>
// <button onClick={shoot}>click here</button>

// </>)
// }

// function MissedGoal()
// {
//     return <h1>Mi</h1>
// }

// function  MadeGoal()
// {
//     return (
//         <><h1>Goal</h1></>
//     )
// }
// function Goal (props)
// {
//     const isGoal=props.isGoal
//     // isGoal=;
//     if(isGoal)
//     {
//         return <>MadeGoal</>
//     }
//     return <>missedGoal</>
// }
// export default Goal
//  function Car(props)
//  {
//     return(
//         <>
//         { <h1> My car is a {props.brand}</h1>}
//         </>
//     )
//  }

//  function App()
//  {
//     return(

//         <>
//         <Car brand="ford"/>
//         </>
//     )
//  }

//  export default App
// function MadeGoal()
// {
//     return <h1>hello</h1>
// }
// function MissGoal()
// {
//     return <h1>hello1</h1>
// }

//  function Car(props)
//  {

//     const isGoal=props.isGoal;
//     return(
//         <>
//         { <h1> My car is a {isGoal ? <MadeGoal/> : <MissGoal/>}</h1>}
//         </>
//     )
//  }

//  function App()
//  {
//     return(

//         <>
//         <Car brand="false"/>
//         </>
//     )
//  }

//  export default App


// function MY()
// {
//     const cars=['Ford','BMW','Audi']
//     return (
//         <>
//         <h1>My Cars</h1>
// <ul>

//     {cars.map(
//         (car)=><li>I am a {car}</li>
        
//         )}
// </ul>
//         </>
//     )
// }

// function MY()
// {
//     const car=[
        
//         " Ford",
//         " Ford",
//         " Ford",
//         " Ford",
//         " Ford",
//         " Ford"
    
//     ]
// return(
// <>
// <h1>My cars</h1>
// <ul>
// {car.map(
// (car)=><li>i am a {car}</li>
// )
// }

// </ul>


// </>


// )

// }



//  export default MY

// function My()
// {
//     const cars=
//     [
// {id: 1001,brand:'Ford'},
// {id:1002,brand:"BMW"},
// {id:1002,brand:"BMW"}
// ]
// return(
// <>
// <h1>
//     My Cars
// </h1>
// <ul>

//     {cars.map(
        
//         (car)=>
//         <li key={car.id}>
//             I am a {car.brand} id is {car.id}
//         </li>)}
// </ul>

// </>

// )
// }

// function App()
// {
//     return(
//         <>
//         <My />
//         </>
//     )
// }
// export default App


// function MYForm()
// {
//     const [name,setName]=useState(" ");

// function handleChange(e)
// {
//     setName(e.target.value);
// }
// return (

//     <>
//        <form>
// <label>
//     Enter Your Name
// </label>
// <input type="text" value={name} onChange={
//   handleChange
//   // (e)=>setName(e.target.value)
//   }
//   />
// <p>Current value: {name}</p>
//     </form>
    
//     </>
// )

// }
// export default MYForm

//  function Color()
//   {
//     return(
//         <>
//         <App color="red,green r/>
//         </>
//     )
//   }

//   function App()
//   {
//  const [colo]=useState({
//   brand:"phones",
//   model:"phone",
//   brand:"phoneer",
//  });
//  return <h1>My Favorite color is { colo.brand} !</h1>   
//   }
// export default App


// function timer()
// {
//   const [count,setCount]=useState(0);
//   useEffect(()=>
//   {
//     setTimeout(

//       ()=>
//       {setCount(

//         (count)=>count+1
        
//     )},1000)
//   })
//   return <h1>i have rendered {count} times</h1>
// }


// function Timer()
// {
//   const [count,setCount]=useState(0)
//   useEffect(()=>{
//     setTimeout(()=>
//     {
//       setCount((count)=>count+1)
//     },1000)
//   })
// return <h1>{count}</h1>
// }

// export default Timer


// function Counter()
// {
//   const [count,setCount]=useState(0)
//   const [calculation,setCalculation]=useState(0);
//   useEffect(()=>
//   {
//     setCalculation(()=>count*2)
//   },[count])
// return (

//   <>
//   <p> Count: {count}</p>
//   <button onClick={()=>
//     setCount((c)=>c+1)}>+++</button>
//   <p> Calcultion: {calculation}</p>
//   </>
// )
// }
// export default Counter

// function Counter()
// {
//   const[count,setCount]=useState(0)
//   return (

//     <>
//     <p>
//       Count:{count}
//       </p>
// <button onClick={()=>setCount((c)=>c+1)}>+++</button>

//     <p> Cal {count*2}</p>
//     </>
//   )
// }

// const UserContext=createContext();
// function Component1()
// {
//   const [user,setUser]=useState("Linus1");
// return (
//   <UserContext.Provider value={user}>
// <h1>{`hello ${user}`}</h1>
// <Component2/>

//   </UserContext.Provider>
// )
// function Component2()
// {
//   return (
//     <>
//     <h1>
//       Component2
//    </h1>

// <Component3/>
//     </>
//   )
// }

// function Component3()
// {
//   const user=useContext(UserContext)
//   return (
//     <>
//     <h1>
//       Component 3
//     </h1>
//     <h2>{`Hello ${user} again`}</h2>
//     </>
//   )
// }
// }

// export default Component1





// const UserContext=createContext()
// function Component1()
// {
//   const [user,setuser]=useState("Linu1")

// return(

//   <>
//   <UserContext.Provider value={user}>
//     <h2>{`Hello ${user} again`}</h2>
// <Component2></Component2>
//   </UserContext.Provider>
  
//   </>
// )
// }
// function Component2()
// {
//   return(
//     <><h1>Component2</h1>
//     <Component3></Component3>
//     </>
//   )

  
// }
// function Component3()
// {
//    const user=useContext(UserContext)

//   return(
//     <><h1>Component3</h1>

//     <h2>Hello {user} again </h2>

//     </>
//   )

  
// }

// export default Component1



function Co()
{
  const [inputValue,setInputValue]=useState("")
  const count=useRef(0)
useEffect(()=>{
  count.current=count.current+1;
})
return (<>
<p>Type in the input field </p>
<input type="text"
value={inputValue}
onChange={(e)=>setInputValue(e.target.value)}
/>
<h1>Render Count: {count.current}</h1>
<h1>Value: {inputValue}</h1>
</>)
}
export default Co