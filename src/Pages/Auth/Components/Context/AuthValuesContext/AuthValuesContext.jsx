import {createContext, useContext, useState} from "react";

const AuthValuesContext = createContext(null);

export const useAuthValuesContext = () => useContext(AuthValuesContext);

export const AuthValueProvider = ({children}) => {

    const inputs = (value) => {

        return {
            name: value,
            email: value,
            password: value,
            confirmPassword: value,
        }
    }

    const [values, setValues] = useState({
        ...inputs(""),
    });

    const [active, setActive] = useState({
        ...inputs(false),
    });

    const [errors, setErrors] = useState({
        ...inputs(true),
    });

    return (
        <AuthValuesContext.Provider value={{

            inputs,

            values,
            setValues,

            active,
            setActive,

            errors,
            setErrors,
        }}>
            {children}
        </AuthValuesContext.Provider>
    )
}