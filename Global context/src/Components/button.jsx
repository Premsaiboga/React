import {GlobalContext} from "./globalContext"
import { useContext } from "react"


function Button() {
    const {them, setThem} = useContext(GlobalContext)
    function clicked(){
        if (them === 'light'){
            setThem('dark')
        }else{  
            setThem('light')
        }
    }
   return (
    <button onClick={clicked}> change theam</button>
   ) 
}
export default Button