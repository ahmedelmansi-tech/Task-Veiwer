
const Button = ({text="click", onClick ,style}) => {

  
  return (
    <button className="btn" onClick={onClick} style={style}>
      {text}
    </button>
  )
}

export default Button
