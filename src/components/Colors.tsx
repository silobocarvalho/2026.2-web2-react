
export default function Colors( props: {mapColors: string[]} ){
    props.mapColors.map( color => {
        console.log(color);
    } );

    return(
        <>
            {
                props.mapColors.map( color => {
                    return <h1 style={ {color: color} }>{color}</h1>
                } )
            }
        </>
    )
}