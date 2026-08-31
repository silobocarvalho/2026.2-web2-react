import { useState } from "react";

export default function HappyFace(){

    const[isHappy, setIsHappy] = useState(true);

    function changeFace(){
       setIsHappy(!isHappy)
    }

    return(
        <span onClick={changeFace} style={ {fontSize: '30px'} }> {isHappy ? '😊' : '😢😢'} </span>
    )


}