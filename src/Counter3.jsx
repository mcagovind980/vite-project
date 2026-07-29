import { useReducer } from "react";


    const initialState = 0;

    const reducer = (state, action) => {
    switch (action.type) {
      case "increment":
      return state + 1;

      case "decrement":
      return state - 1;

      default:
      return state;
  }
};

function Counter()
   {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <h2>State: {state}</h2>

      <button onClick={() => dispatch({ type: "increment" })}>
        Increment
      </button>

      <button onClick={() => dispatch({ type: "decrement" })}>
        Decrement
      </button>
    </>
  );
}

export default Counter;