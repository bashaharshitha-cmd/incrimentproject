import { useState } from 'react'

import './App.css'

import React from 'react'

function App() {
  const[count,setCount]=useState(0)
  return (
    <div className='container'>
      <h1>CounterApp</h1>
      <div><h2>{count}</h2></div>
      <button className="incri" onClick={()=>setCount(count+1)}><div>Incriment
  
        </div></button>
      <button className="decri"  onClick={()=>setCount(count-1)}><div>Decriment
  
         </div></button>
      <button className="Res" onClick={()=>setCount(0)}><div>Reset</div></button>

    </div>
  );
};
;
export default App