interface Usuario{
    nome: string;
    idade: number;
    cargo: string;
    numerosSorte: number[];
    vulgos: {
        vulgo1: string;
        vulgo2: string;
    };
}

export default function BoasVindas(usuario: Usuario){
    
    let ehMaiorIdadeStyle = { color: (usuario.idade >= 18 ? "green" : "red"), backgroundColor: "salmon" };

    return(
        <>
            <h1>Seja bem vindo #{usuario.nome}</h1>
            <h3>Seja bem vindo #{usuario.cargo}</h3>
            <h3 style={ehMaiorIdadeStyle}>Idade #{usuario.idade}</h3>

            <h5>{usuario.numerosSorte[0]} e {usuario.numerosSorte[1]}</h5>

            <h5>{usuario.vulgos.vulgo1}</h5>
        </>
    )
}