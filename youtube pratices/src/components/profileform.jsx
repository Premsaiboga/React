import { useState } from "react"




function Profileform(){
    const[form,setForm] = useState({
        name:'',
        email:'',
        password:''
    })

    function profileformchanges(event){
        const {name,value} = event.target
        setForm({...form, [name]:value})
    }
    function formsubmitting(e){
        e.preventDefault()
    }



   return(
    <div>
        <form onSubmit={formsubmitting}>
            <input type="text" name="name" id="name" value={form.name} placeholder="enter your name" onChange={profileformchanges} />
            <input type="email" name="email" id="email" value={form.email} placeholder="enter your email" onChange={profileformchanges} />
            <input type="password" name="password" id="password" value={form.password} placeholder="enter your password" onChange={profileformchanges} />
        </form>
    </div>
   )

}
export default Profileform