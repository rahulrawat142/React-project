import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  //let counter = 15
  let [counter, setcounter] = useState(15)

  const addValue = () => {

    // console.log("clicked ", counter)
    // counter = counter + 1;
    setcounter(prevcounter => prevcounter + 1)
    setcounter(prevcounter => prevcounter + 1)
    setcounter(prevcounter => prevcounter + 1)
    setcounter(prevcounter => prevcounter + 1)


  }

  const removeValue = () => {

    // console.log("clicked ", counter)
    counter = counter - 1;
    setcounter(counter)
    setcounter(counter)
    setcounter(counter)
  }



  // const [counter, setcounter] = useState(1);
  // const addValue = () => {
  //   setcounter((prev) => {
  //     if (prev < 20) {
  //       return prev + 1;

  //     }
  //     return prev;

  //   });
  // };

  // const removeValue = () => {
  //   setcounter((prev) => {
  //     if (prev > 1) {
  //       return prev - 1;

  //     }
  //     return prev;

  //   });
  // };





  return (
    <>
      <h1> chai aur react</h1>
      <h2>counter value:{counter}</h2>

      <button
        onClick={addValue}
      >Add value{counter}</button>

      <br />
      <button
        onClick={removeValue}
      >Remove value{counter}</button>

    </>

  )
}

export default App
