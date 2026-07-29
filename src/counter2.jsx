const Counter=()=>
{

const[count,Increment,Decrement]=useCounter()
return (
    <>
    <h2>
        {count}
    </h2>
<button onClick={Increment}>Incrment</button>
<button onClick={Decrement}>Decrement</button>


    </>
)

}


const Data =()=>
{
    return (
        <>
        <h1>Hello Data</h1>
        </>
    )
}
export default Counter;

export {Data}




