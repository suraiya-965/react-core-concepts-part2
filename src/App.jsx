import { useState } from 'react'

import './App.css'
import Counter from './counter'
import Batsman from './Batsman'


function App() {
  const [count, setCount] = useState(0)
  function handleClick(){
    alert('i am clicked')
  }
  const handleClick3=() => {
    alert('clicked3')
  }
  const handleAdds=(num)=>{
   const newNum=num+5;
   alert(newNum);
  }

  return (
    <>   
      
      <h3>Vite + React</h3>
     <Counter></Counter>
     <Batsman></Batsman>

      <button>click me</button>
      <button onClick={handleClick}>click me</button>
      <button onClick={handleClick3}>click me 3</button>
      <button onClick={() => alert('clicked4')}> click me 4</button>
      {/* <button onClick={handleAdds}>add me</button> */}
      <button onClick= {() => handleAdds(50)}>add me </button>
      
      
    </>
  )
}

export default App
