
import { useReducer } from "react";


const intialvalue = {
    showtext: false,
    changetextstyle: false
}
const SHOWTEXT = 'SHOWTEXT'
const HIDETEXT = 'HIDETEXT'
const CHANGETEXT = 'CHANGETEXT'

function reducer(state, action) {
    switch (action.type) {
        case 'SHOWTEXT':
            return {
                ...state, showtext: true
            }
        case 'HIDETEXT':
            return {
                ...state, showtext: false
            }
        case 'CHANGETEXT':
            return {
                ...state, changetextstyle: !state.changetextstyle
            }
        default:
            return state
    }
}


function Hello() {
    const [state, dispatch] = useReducer(reducer, intialvalue)

    return <>
        <h1 style={{color: state.changetextstyle ? 'red':'yellow', background:state.changetextstyle ? 'yellow':'red'}}>Hello world</h1>
        <button onClick={dispatch({ type: SHOWTEXT })}>show text</button>
        <button onClick={dispatch({ type: HIDETEXT })}>hide text</button>
        <button onClick={dispatch({ type: CHANGETEXT })}>change color text</button>
    </>
} export default Hello