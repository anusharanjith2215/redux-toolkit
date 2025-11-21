import { useState } from "react";
import { increment, decrement } from "../../Redux-Toolkit/CounterSlice/CounterSlice";
import { useDispatch, useSelector } from "react-redux";

function Counter() {

    const dispatch = useDispatch();
    const counterValue = useSelector((globalState)=>globalState.counterSlice.value);
    console.log("Value",counterValue);
    // const [count, setCount] = useState(0);

    function handleIncrement() {
        //   setCount((counter)=>{
        //     counter+=1;
        //     return counter;
        //   });
        dispatch((increment()));
    }

    function handleDecrement() {
        //   setCount((counter)=>{
        //      counter-=1;
        //      return counter;
        //   });
        dispatch(decrement());
    }

    return (
        <>
            <div><h3>Counter {counterValue}</h3></div>

            <button onClick={handleIncrement}>StepUp</button>
            <button onClick={handleDecrement}>StepDown</button>
        </>
    )
}

export default Counter;