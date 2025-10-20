import { useState } from "react"



function Multiform() {
    const registerfields = [
        { name: 'name', type: 'text', placeholder: 'please enter yourname', id: 'name' },
        { name: 'email', type: 'email', placeholder: 'please enter your email', id: 'email' },
        { name: 'password', type: 'password', placeholder: 'please enter your password', id: 'password' },
        { name: 'phone', type: 'tel', placeholder: 'please enter your phone', id: 'phone' },
        { name: 'address', type: 'text', placeholder: 'please enter your address', id: 'address' }

    ]
    const loginfields = [
        { name: 'email', type: 'email', placeholder: 'please enter your email', id: 'email' },
        { name: 'password', type: 'password', placeholder: 'please enter your password', id: 'password' },
    ]

    const [registerdata, setRegisterdata] = useState({
        name: '',
        email: '', password: '', phone: '', address: ''
    })
    const [logindata, setLogindata] = useState({
        email: '', password: ''
    })

    function registerformdata(event) {
        const { name, value } = event.target
        setRegisterdata({ ...registerdata, [name]: value })
    }
    function onsubmitregister(event) {
        event.preventDefault()
        alert(`name: ${registerdata.name},email:${registerdata.email},password:${'*'.repeat(registerdata.password.length)}`)
    }

    function loginformdata(event) {
        const { name, value } = event.target
        setLogindata({ ...logindata, [name]: value })
    }

    function onsubmitlogin(event) {
        event.preventDefault()
        alert(`email:${logindata.email},password:${'*'.repeat(logindata.password.length)}`)
    }

    return (
        <div>
            {/* //Registerform */}
            <div>
                <form onSubmit={onsubmitregister}>
                    {registerfields.map(field =>
                        <input type={field.type} name={field.name} id={field.id} placeholder={field.placeholder}
                            value={registerdata[field.name]} onChange={registerformdata} />
                    )}
                    <button type='submit'>register</button>
                </form>
            </div>
            <div>
                <p>{registerdata.name}</p>
                <p>{registerdata.email}</p>
                <p>{'*'.repeat(registerdata.password.length)}</p>
                <p>{registerdata.address}</p>
                <p>{registerdata.phone}</p>
            </div>
            {/* //Loginform */}
            <div>
                <form onSubmit={onsubmitlogin}>
                    
                    {loginfields.map(field =>(
                        <>
                        <input type={field.type} name={field.name} id={field.id} placeholder={field.placeholder}
                            value={logindata[field.name]} onChange={loginformdata} /><br/></>
                    ))}
                    <button type="submit">login</button>
                </form>
            </div>
            <div>
                <p>{logindata.email}</p>
                <p>{'*'.repeat(logindata.password.length)}</p>
            </div>
        </div>
    )
} export default Multiform
