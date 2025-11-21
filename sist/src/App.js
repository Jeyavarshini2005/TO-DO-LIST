import  {useState} from 'react';
import './App.css';

function App() {
  const [task,setTask]=useState("")
  const [tasks,setTasks]=useState([]) 

  const addtask=() => {
    if(task.trim()=="") return;
    if(editTaskIndex > -1){
      const  updatedTasks=tasks.map((t,index) => index === editTaskIndex ? task:t);
      setTasks(updatedTasks);
      setEditTaskIndex(-1);
    }
  }

  return (
    <div className='row'>
      <input 
        className='input'
        type="text"
        placeholder="plan your task !!!!"
        value={task}> </input>


  </div>
  
    
  }

export default App;
