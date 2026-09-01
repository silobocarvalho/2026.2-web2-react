import { useState } from 'react';
import './App.css'
import BoasVindas from "./components/BoasVindas.tsx"
import CassinoSlot from './components/CassinoSlot.tsx'
import Colors from './components/Colors.tsx'
import ShoppingListCart from './components/ShoppingCart/ShoppingListCart.tsx';
import ShoppingListItem, { type ListItem } from './components/ShoppingCart/ShoppingListItem.tsx';
import ContadorSemStates from './components/states/ContadorSemStates.tsx';
import HappyFace from './components/states/HappyFace.tsx';
import ColorBox from './components/states/ColorBox/ColorBox.tsx';
import ColorBoxGrid from './components/states/ColorBox/ColorBoxGrid.tsx';
import UserExample from './components/states/UserExample.tsx';
import Emojies from './components/states/EmojiesGame/Emojies.tsx';



function randomFruit(){
  let random = Math.floor(Math.random()*3);
  switch(random){
    case 0: return '🍒'
    case 1: return '🍍'
    case 2: return '🥝'
    default: return '😒'
  }
}

function App() {
  
  const shoppingListItems: ListItem[] = [
    { id: 1, name: "Maçã", quantity: 5, isCompleted: true },
    { id: 2, name: "Banana", quantity: 3, isCompleted: false },
    { id: 3, name: "Leite", quantity: 2, isCompleted: true },
    { id: 4, name: "Pão", quantity: 4, isCompleted: false },
    { id: 5, name: "Ovos", quantity: 12, isCompleted: true },
    { id: 6, name: "Arroz", quantity: 1, isCompleted: false }
  ];

  return (
    <>
        <BoasVindas nome="Sidartha" cargo="Professor" idade={35} numerosSorte = { [23, 32, 45] } vulgos = { {vulgo1: "apelido 1", vulgo2: "apelido 2"} } />   
        <Colors mapColors = { ["blue", "yellow"] } />
        <br /><br /><br />
        <CassinoSlot primeiro = {randomFruit()} segundo={randomFruit()} terceiro={randomFruit()} />

        <ShoppingListCart shoppingListItens={shoppingListItems} />

        <ContadorSemStates />

        <HappyFace />
        
        <ColorBoxGrid />

        <UserExample />

        <Emojies />

        <br /><br /><br /><br /><br /><br /><br /><br />
    </>
  )
}

export default App
