import ColorBox from "./ColorBox";

export default function ColorBoxGrid(){

    const boxes = [];

     for (let i = 0; i < 25; i++) {
        boxes.push(<ColorBox key={i} />);
     }


    return(
        <div className="colorboxgrid">
            {boxes}
        </div>
    )
}