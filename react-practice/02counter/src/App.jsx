import { use, useState } from 'react'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15)

  console.log(useState(15))
  // let counter = 15

  const addValue =() => {
    console.log(counter);
    setCounter(counter + 1)
  }

  const removeValue = () => {
    if(counter <= 0){
      return
    }
    setCounter(counter -1)
  }

  return (
    <>
    <h1>Chai aur project</h1>
    <h3>Counter value: {counter}</h3>

    <button onClick={addValue}>Add value {counter}</button>
    <br />
    <button onClick={removeValue}>Remove value {counter}</button>
    </>
  )
}

export default App
