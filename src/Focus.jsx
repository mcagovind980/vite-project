// import { useRef } from "react";

import { useState } from "react"

// function Focus()
// {
//     const el=useRef();

// const FocusInput=()=>{
//     el.current.focus();
// }
// return (
// <>
// <input type="text" ref={el}></input>
// <button onClick={FocusInput}>
//     Focus Input
// </button>
// </>

// )

// }
// export default Maths
//  function Maths()
//  {
//     const  fruit=[2,23,7]
//   const r=fruit.find((n)=>n==23)
//     return (
//         <>
//         <h2>filter()</h2>

    
// {
//     // r.map(f=>
//     <li key ={r}>{r}</li>

    
// }    
        
//         </>
//     )
//  }


// function Maths()
// {
//     const num=[2,34,54,67,10]
//     const i=num.findIndex((n)=>n==34)
// return(
//     <>
//     <h1 >{i}</h1>
//     </>
// )

// }

// function Maths()
// {
//     const fruit=["Apple","Banana","cherry"]

// return(

//     <>
//    <h1>{fruit.forEach((v)=>v)}</h1>
//     <h1>{k}</h1>
//     </>
// )

// }


// function Maths()
// {
//     const k=[10,20,30]
//     const sum=k.reduce((to,n)=>to+n)

//     return <h2>{sum}</h2>
// }

// function Maths()
// {
//     const k=[2,34,45,5]
//         const o=k.some((n)=>n>5)

//     return(
        

//         <>
// {        o.toString()}
        
//         </>
//     )
// }


// function Maths()
// {
//     const k=[23,34,45,6,1]
//     k.sort((a,b)=>a-b)

//     return(
        
//         <>
//         <h1>{k.map((p)=>p)}</h1>
//         </>
//     )
// }

// function Maths()
// {
//     const k=[23,34,45,6,145]
//     k.reverse()

//     return(
        
//         <>
//         <h1>{k.map((p)=>p)}</h1>
//         </>
//     )
// }


// function Maths()
// {
//     // const k=[23,34,45,6,145]
//     // const k=Math.ceil(4.1)
//     // const k=Math.trunc(4.1)
//     // const k=Math.sqrt(41)
//     // const k=Math.pow(2,4)
//     // const k=Math.max(23,34,45,6,145)
//     // const k=Math.min(23,34,45,6,145)
//     // const k=Math.random()

//     return(
        
//         <>
//         <h1>{k}</h1>
//         </>
//     )
// }

// function Maths()
// {
//     // const k=[23,34,45,6,145]
//     const k=Math.floor(4.9)

//     return(
        
//         <>
//         <h1>{k}</h1>
//         </>
//     )
// }

// function Maths()
// {
//     // const k=[23,34,45,6,145]
//     const k=Math.round(40)

//     return(
        
//         <>
//         <h1>{k}</h1>
//         </>
//     )
// }

// function Maths()
// {
//     const k=[23,34,45,6,145]
//     k.pop()

//     return(
        
//         <>
//         <h1>{k.map((p)=>p)}</h1>
//         </>
//     )
// }
// function Maths()
// {
//     const k=[23,34,45,6,145]
//     k.push(3)

//     return(
        
//         <>
//         <h1>{k.map((p)=>p)}</h1>
//         </>
//     )
// }

// function Maths()
// {
//     const k=[23,34,45,6,145]
//    const t= k.slice(1,3)

//     return(
        
//         <>
//         <h1>{t.map((p)=>p)}</h1>
//         </>
//     )
// }

// function Maths()
// {
//     const k=[23,34,45,6,145]
//    const t= k.slice(2,5)

//     return(
        
//         <>
//         <h1>{t.map((p)=>p)}</h1>
//         </>
//     )
// }

// function App4()
// {
// return (
//     <>
//     <h1>Hello REact</h1>
//     </>
// )
// }
export default App4

// function Header()
// {
// return (
//     <>
//     <h1>Header REact</h1>
//     </>
// )
// }
// function Footer()
// {
//     return (<>
//     <h1>hello Footer</h1>
//     </>)
// }

// function App4()
// {
//     return(

//         <>
//         <Footer/>
//         <Header/>
//         </>
//     )
// }

// function Student(props)
// {
//     return(
//         <h2>Name:{props.name}</h2>
//     )
// }
// function App4()
// {
//     return(
//         <>
//         <Student name="Govind"/>
//         </>
//     )
// }

// function Goal(props)
// {
//     return(
// props.isGoal ? <h1>Goal</h1> :<h1>Missed</h1>
//     )
// }
// function App4()
// {
//     return(
//         <>
//         <Goal isGoal={true}/>
//         </>
//     )
// }

//  function show()
//         {
//             alert("button clicked")
    
//         }
// function App4()
//     {
       

//         return <button onClick={show}>Click</button>
//     }


// function App4()
// {
//     const [count,setCount]=useState(0);
    

//     function sh()
//     {
//          return setCount(count+1)
//     }
//     return (

//         <>
//         <h1>{count}</h1>

//         <button onClick={sh}>Increment</button>
//         </>
//     )
// }


// function App4()
// {
//     const [name,setName]=useState(0);
//     return(

//         <>
//         <input value={name}
//         onChange={(e)=>setName(e.target.value)}
// />        
// <h1 >{name}</h1>
//         </>
//     )
// }


function App4()
{
    const [check,setCheck]=useState("")
return(
<>
<select onChange={(e)=>setCheck(e.target.value)}>
    <option>Delhi</option>
    <option>Delhi1</option>
    <option>Delhi2</option>
    <option>Delhi3</option>
</select>
</>

)


}

// function App4()
// {
//     const [check,setCheck]=useState(false)
// return(
// <>
// <input type="radio"
// value="k"
// onChange={(e)=>setCheck(e.target.value)}
// />
// <h1>{check ?" checked":"Unchecked"}</h1>
// <h1>{check}</h1>
// </>

// )


// }