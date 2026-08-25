export default function CassinoSlot(props: {primeiro: string, segundo: string, terceiro: string}){
    let frase = "";
    let isWinner = props.primeiro == props.segundo && props.segundo == props.terceiro;

    frase = isWinner ? "Você ganhou!" : "Você perdeu!"
        
    return(
        <>
            {props.primeiro} - {props.segundo} - {props.terceiro}
            <h1>{frase}</h1>
        </>
    )
}