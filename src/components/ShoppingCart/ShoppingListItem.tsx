import "./ShoppingListItem.css"

export interface ListItem{
    id: number, 
    name: string, 
    quantity: number, 
    isCompleted: boolean
}

export default function ShoppingListItem(listItem: ListItem){
    
    let cssClassName = listItem.isCompleted ? 'completed' : 'incomplete';

    function alterarCss(event: React.MouseEvent<HTMLLIElement>){
        console.log("Alterar o CSS de forma dinamica!!!")
        event.currentTarget.classList.toggle("completed")
    }

    return(
        <li className={cssClassName} onClick={alterarCss}> {listItem.name} - {listItem.quantity} unidades</li>
    );
}