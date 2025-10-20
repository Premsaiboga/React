import { useState } from "react"


function You(){
    const [name,setName]=useState('')
    
    function inputchange(event){
        const{value}=event.target
        setName(value)

    }
    function formsubmited(event){
        event.preventDefault()
        alert(`your name is ${name}`)
    }

    return(
        <div>
            <form onSubmit={formsubmited}>
                <input type="text" name="name" id="name"
                placeholder="enter your name"
                value={name} onChange={inputchange} />

                <button type="submit">
                    submit
                </button>
            </form>
        </div>
    )
}export default You