import {createContext, useContext, useEffect, useState} from "react";

const UserContext = createContext(null);

export const useUserInfo = () => useContext(UserContext);

export const UserInfoProvider = ({children}) => {

    const [ isLoggedIn, setIsLoggedIn ] = useState(false);
    const [ firstJoin, setFirstJoin ] = useState(false);
    const [ name, setName ] = useState('');

    return (
        <UserContext.Provider value = {{isLoggedIn, setIsLoggedIn, name, setName}}>
            {children}
        </UserContext.Provider>
    )
}