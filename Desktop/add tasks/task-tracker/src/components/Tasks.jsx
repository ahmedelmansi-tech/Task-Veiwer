import Task from "./Task"


const Tasks = ({tasks,removeClick,reminder}) => {




  return (
    <>
      {tasks.length === 0 || !tasks ? <h1 className="no-tasks">No Tasks TO Show</h1>: 
     (tasks.map((ts,index)=>{
            return <Task key={index} ts={ts} 
            removeClick={removeClick}
            reminder={reminder}/>
      }))
     } 
    </>
  )
}


export default Tasks
