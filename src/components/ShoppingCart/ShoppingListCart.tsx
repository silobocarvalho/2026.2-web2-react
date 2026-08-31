import type { ListItem } from "./ShoppingListItem";
import ShoppingListItem from "./ShoppingListItem";

interface ShoppingListCart{
    shoppingListItens: ListItem[]
}

export default function ShoppingListCart({shoppingListItens}: ShoppingListCart){
    return(
        <>
            <h1>Todo List</h1>
            {shoppingListItens.map( item => {
                return <ShoppingListItem {...item} />
            })}

        </>
    )
}