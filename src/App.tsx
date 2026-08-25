import './App.css'
import BoasVindas from "./components/BoasVindas.tsx"
import CassinoSlot from './components/CassinoSlot.tsx'
import Colors from './components/Colors.tsx'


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
  
  return (
    <>
         <BoasVindas nome="Sidartha" cargo="Professor" idade={35} numerosSorte = { [23, 32, 45] } vulgos = { {vulgo1: "apelido 1", vulgo2: "apelido 2"} } />   
        <Colors mapColors = { ["blue", "yellow"] } />
        <br /><br /><br />
        <CassinoSlot primeiro = {randomFruit()} segundo={randomFruit()} terceiro={randomFruit()} />
    </>
  )
}

export default App
