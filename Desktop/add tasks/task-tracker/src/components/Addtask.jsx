import { useState } from "react"
// import {v4 as uuidv4} from "uuid"
const Addtask = ({newDataToServer , showList}) => {
const [text,setText] = useState("")
const [day, setDay] = useState("")
const [reminder, setReminder] = useState(false)


const createNewTask = (e)=>{
    e.preventDefault();

    if (!text || text.length === 0){
        alert("Please Fill The Inputs");
        return
    } 
    const lastTask = {
        // id:uuidv4(),
        text,
        day,
        reminder
    }

    newDataToServer(lastTask);
    setDay("");
    setText("");
    setReminder(false)
}




  return showList ? (
    <div>
        <form onSubmit={createNewTask}>
            <div className="input-container">
                <label>Task</label>
                <input type="text"  
                value={text} 
                placeholder="Add Task" onChange={(e) => setText(e.target.value)}/>
            </div>
            <div className="input-container">
                <label>Day & Time</label>
                <input type="text" 
                value={day} 
                placeholder="Add Day & Time" onChange={(e) => setDay(e.target.value)}/>
            </div>
            <div className="input-container">
                <label>Set Reminder</label>
                <input 
                type="checkbox" 
                checked={reminder} onChange={(e) => setReminder(e.currentTarget.checked)}/>
            </div>
            <input type="submit" 
            value="Save Task" />
        </form>
    </div>
  ) : null 
}

export default Addtask
