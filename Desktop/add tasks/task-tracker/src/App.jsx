import './App.css';
import { useState , useEffect} from 'react';
import {BrowserRouter , Route, Routes } from "react-router-dom";
import Header from './components/Header';
import Tasks from './components/Tasks';
import Addtask from './components/Addtask';
import Footer from './components/Footer';
import About from './components/About';
function App() {
const [tasks , setTasks] = useState([])

// Controlling the Preview of the Task List 
const [showList , setShowList] = useState(false);

useEffect(()=>{
  const bringDataFromServer = async ()=> {
    const response = await fetch("http://localhost:7000/tasks")
    const data = await response.json()
    setTasks(data);
  } 

bringDataFromServer()
},[])


// Remove Tasks 
const terminateTask = (id)=>{
  console.log("TERMINATE X >>" , id);
  const deleteFromDb = async ()=>{
    await fetch(`http://localhost:7000/tasks/${id}`,{
      method:"DELETE"
    })
  }
  deleteFromDb()
  setTasks(tasks.filter((task)=> task.id !== id))
}

// Set reminder 

const reminder = async (id)=>{

const respo = await fetch(`http://localhost:7000/tasks/${id}`)
    
// Health Ckeck is the Code is 200
    if (!respo.ok) {
    console.log("Task not found");
    return;
    }

const dataNewTask = await respo.json()

const updateTheServer = {...dataNewTask, reminder:!dataNewTask.reminder}

const updates = await fetch(`http://localhost:7000/tasks/${id}`,{
  method:"PUT",
  headers:{
    "Content-Type":"application/json"
  },
  body:JSON.stringify(updateTheServer)
})

 // UI PART ....
setTasks(tasks.map((task)=>{
    return task.id === id ? updates : task}))
    
}





// Sending data to server 
const newDataToServer = (newTask)=>{
  console.log(newTask);

// SERVER PART
  const addNewTaskToDb = async ()=>{
    const respo = await fetch(`http://localhost:7000/tasks`,{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(newTask)
    })

    const dataNewTask = await respo.json()
    setTasks([dataNewTask, ...tasks])
  }
  addNewTaskToDb()
}


const toggleList = ()=>{
  setShowList(!showList)
}

  return (
    <BrowserRouter>
    <div className='container'>
      <Header showList={showList} toggleList={toggleList} />
      <Routes>
          <Route  path="/" exact element={
               <>
                <Addtask newDataToServer={newDataToServer} showList={showList}/>
                <Tasks 
                tasks={tasks} 
                removeClick={terminateTask}
                reminder={reminder}
                />
                <Footer />
               </>
          }></Route>

          <Route path='/about' element={<About/>}/>
      </Routes>
        </div>
    </BrowserRouter>
  );
}

export default App;