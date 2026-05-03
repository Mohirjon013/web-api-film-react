import { createContext, useState } from "react";


export const Context = createContext(null)


export const MovieContext = ({children}) => {
    const [movies, setMovies] = useState([])
    
    return (
        <Context.Provider value={{movies, setMovies}}>
            {children}
        </Context.Provider>
    )
}