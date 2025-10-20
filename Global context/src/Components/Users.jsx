import React, { useState } from "react";

function Users() {
    const [data, setData] = useState([]);

    const handleapi = () => {
        console.log("clicked")
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((response) => response.json())
            .then((json) => setData(json));
    };
    const [count, setCount] = useState(0);

    const incrementer = () => {
        setCount(count+1)
        console.log(count)
    }


    return (
        <>
        <div>
            <button onClick={handleapi}>Fetch Users</button>
            <p>{data && data.map(user => (<p key = {user.id}>{JSON.stringify(user)}</p>
        ))}</p>
        </div>
        <div>
            <button onClick={incrementer}>increment</button>
        </div>
        </>
    );
}

export default Users;