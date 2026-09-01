import { useState } from "react";
import {v4 as uuid} from "uuid";


export default function Emojies(){

    const randomEmojies = ['😢', '😊', '👌', '😘', '💕', '😁', '🤣', '😂', '😒', '👍', '😍']

    const[emojies, setEmojies] = useState([ {id: uuid(), emoji: '😢'} ]);
    
    function addEmoji(){
        //adicionar emoji no array
        let indiceRandom = Math.floor(Math.random() * (randomEmojies.length));
        let randomEmoji = randomEmojies[indiceRandom];
        
        setEmojies( (qualquerNome) => {
            return [...qualquerNome, {id: uuid(), emoji: randomEmoji}]
        } );
    }

    function removeEmoji(emojiId: string){
        if(window.confirm("Tem certeza?")){
            const newEmojies = emojies.filter( (item) => {
                return item.id !== emojiId
            })
            setEmojies(newEmojies)
    }
    }

    return(
        <div>
            {emojies.map( (item) => (
                <span style={ {fontSize: '2rem'} } onClick={ () => removeEmoji(item.id)}>{item.emoji}</span>
            ))}
            <br></br>
            <button onClick={addEmoji}>Add Emoji</button>
        </div>
    )

}