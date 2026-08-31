import "./ColorBox.css"
export default function ColorBox(){

    function changeColor(event: React.MouseEvent<HTMLDivElement>){
        event.currentTarget.style.backgroundColor = getRandomRGB();
    }

    function getRandomRGB(){
        return "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");        
    }

    return(
        <div className="colorBox" onMouseOver={changeColor}></div>
    )
}