import { useState, createContext } from 'react'

export const GlobalContext = createContext(null)

export function GlobalProvider({children}){
    const [them,setThem] = useState('light')
    const [text,setText] = useState('hello world')
    return (
        <GlobalContext.Provider value ={{them,setThem,text,setText}}>
            {children}
        </GlobalContext.Provider>
    )
}
export default GlobalProvider
