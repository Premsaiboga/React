import { GlobalContext }from "./globalContext";
import { useContext } from "react";

function Text(){
    const {them} = useContext(GlobalContext);
    return (
        <div>
            <p style = {them === "light" ? {color : "blue", background: "yellow"}:{color: "yellow", background:"blue "}}>hello world</p>
        </div>
    )

}
export default Text
