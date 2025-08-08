import Button from "./shared/Button"
import { useLocation } from "react-router-dom"

const Header = ({showList,toggleList}) => {
  const location = useLocation();

  return (
    <header className="header-tag">
       <h1>Task Tracker</h1>

      { location.pathname === "/" && <Button 
       text={showList ? `Close` : 'Add'}
       style={{
        backgroundColor: showList ? "red" : "#88D66C"
       }} 
       onClick={toggleList}/>}
    </header>
  )
}

export default Header
