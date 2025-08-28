import {createContext, useContext, useState} from "react";

const ResponseContext = createContext(null);

export const useResponse = () => useContext(ResponseContext);

export const ResponseProvider = ({children}) => {

    const [ isLoading, setIsLoading ] = useState(false);

    return (
        <ResponseContext.Provider
            value={{
                isLoading,
                setIsLoading,
            }}
        >
            {children}
        </ResponseContext.Provider>
    )
}