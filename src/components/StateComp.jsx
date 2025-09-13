import { useState } from "react";


function StateComp() {
    const {value, setValue} = useState(11);


    return (
        <div>
            <h1>Value: {value}</h1>
            <button onClick={() => useState(value + 1)}>Increment</button>
        </div>
    );
}


export default StateComp;

