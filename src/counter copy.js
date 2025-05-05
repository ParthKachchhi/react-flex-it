import { useState } from 'react';
import './App.css';

function App() {
  const [data1, setData1] = useState(0)


  const Change1 = () => {
    setData1(data1 + 1)
  }

  const Change2 = () => {
    if(data1 !== 0){
      setData1(data1 - 1)
    }
  }

  const Change3 = () => {
    setData1(data1 + 5)
  }

  const Change4 = () => {
    if(data1 !== 0){
      setData1(data1 - 5)
    }
  }



  return (
    <div className="App">
      <h1>{data1}</h1>
      <button onClick={Change1}>+1</button>
      <button onClick={Change2}>-1</button>
      <button onClick={Change3}>+5</button>
      <button onClick={Change4}>-5</button>
      
      
    </div>
  ); 
}

export default App;
