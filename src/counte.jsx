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
export default Counter;
