
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import './App.css';
import Card from './Card';

function App() {

  const [item, setItem] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTasks((prev) => [...prev, { id: uuidv4(), task: item }]);
  }

  const handleDelete = (id) => {
    const updated = tasks.filter((task) => task.id !== id);
    setTasks(updated);
  }

  const renderedItems = tasks.map((taskItem) => {
    return <Card taskItem={taskItem} handleDelete={handleDelete} />
  });

  return (
    <div className='container'>
      <h1>Add Items to List</h1>
      <form onSubmit={handleSubmit}>
        <input className="search" name='item' placeholder='Type something and press Enter' value={item} onChange={(e) => setItem(e.target.value)}></input>
        <button className="addbtn" type='submit'>Add</button>
      </form>
      {renderedItems}
    </div>
  );
}

export default App;
