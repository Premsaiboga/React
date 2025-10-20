import { useState } from "react";


function Form() {

    const [form, setForm] = useState({
        name: '',
        email: ''

    })

    function formdata(event) {
          const {name,value} = event.target
          setForm({...form,[name]:value})
    }

    function handleform(e) {
        e.preventDefault()
    }

    return (
        <div>
            <form onSubmit={handleform}>
                <input type="text" id='name' name='name' placeholder="enter your name" onChange={formdata} value={form.name} />
                <input type="email" name="email" id="email" placeholder="enter your email" onChange={formdata} value={form.email} />

                <button type="submit">submit</button>

            </form>
        </div>


    )
}
export default Form