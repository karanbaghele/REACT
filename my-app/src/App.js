import './App.css';
import { useState } from "react";

function App() {

  //const items = ["Item1", "Item2","Item3", "Item4", "Item5", "Item6"]
   const[items, setItems ]= useState([
    "Item1", 
    "Item2",
    "Item3", 
    "Item4",
    "Item5",
    "Item6"
   ])

  const [value, setValue]=useState("") 
  

  function onAdd(event) {
    event.preventDefault();
    const task = value.trim();
    if (!task) return;

    setItems(currentItems => [...currentItems, task]);
    setValue("");
  }

  return (
    <div className="App">
      <header className = "app-header">
        <h1>TO DO APP</h1>

        <form onSubmit={onAdd}>
          <input
            type="text"
            aria-label="New task"
            placeholder="Enter the Items"
            value={value}
            onChange={event => setValue(event.target.value)}
          />
          <button type="submit">ADD</button>
        </form>
        <ol>
          {items.map((item, i)=>(
            <li
            key={i}
            style={{
              color:"blue"
            }}
            >{item}</li>

          ))
          }
        </ol>
      </header>

   
        
    </div>
  );
}

export default App;
