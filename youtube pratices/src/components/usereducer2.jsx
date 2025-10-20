import { useReducer } from "react";


const inti = {
    value: 0,
    showhide : true
}

const INCREASE = 'INCREASE'
const RESET = 'RESET'
const SHOWHIDE = 'SHOWHIDE'

function reducer(state,action){
    switch (action.type) {
        case INCREASE:
            return {
                ...state,value:state.value+1
            }
        case RESET:
            return {
                ...state,value: 0 
            }  
        case SHOWHIDE:
            return{
                ... state,showhide : !state.showhide
            }
    
        default:
            return state
    }
}

function Increment(){
    const [state,dispatch] = useReducer(reducer,inti)

    return (
        <>
        <h1>Increamenter</h1>
        {state.showhide && <h3>{state.value}</h3>}

        <button onClick={()=> dispatch({type : INCREASE })}>+</button>
        <button onClick={()=> dispatch({type : RESET })}>Reset</button>
        <button onClick={()=> dispatch({type : SHOWHIDE })}>Show/Hide</button>
        </>
    )
}export default Increment