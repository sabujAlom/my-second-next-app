'use client'
import { useState } from "react";


const Counter = () => {
    const[count, setCount] = useState(0)
    console.log('counter value in counter component', count)
    return (
        <div>
            <h2 className='text-5xl'>Count: {count} </h2>
            <button onClick={()=>{setCount(count+1)}} className="btn">Increment</button>
        </div>
    );
};

export default Counter;