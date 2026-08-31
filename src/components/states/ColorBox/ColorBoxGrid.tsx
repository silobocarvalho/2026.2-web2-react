export default function ColorBoxGrid(){

    const boxes = [];

    for(let i = 0; i <= 25; i++){
        boxes.push(<div key={i} className="colorboxgrid-item">{i}</div>);
    }

    return(
        <div className="colorboxgrid">
            {boxes}
        </div>
    )
}