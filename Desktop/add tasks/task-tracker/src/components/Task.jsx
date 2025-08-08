import Button from "./shared/Button"

const Task = ({ts,removeClick,reminder}) => {

  return (
       
    <div className={`task-wrapper ${ts.reminder ? "reminder" : ''}`}
    onDoubleClick={() => reminder(ts.id)}>
        <h2>{ts.text}</h2>
        <h3>{ts.day}</h3>
        <Button text="X"  onClick={()=>removeClick(ts.id)}/>
    </div>

  )
}

export default Task


