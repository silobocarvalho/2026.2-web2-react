import { useState } from "react";

export default function ContadorSemStates(){
    
    const [num, setNum] = useState(0);

  
    function increaseNumber(){
        setNum(num + 1);

        setTimeout(() => {
            console.log(num + 1);
        }, 3000);
    }
    
    return (
        <div>
            <h2>Contador: {num}</h2>
            <button onClick={increaseNumber}>Incrementar</button>
        </div>
    );
}
