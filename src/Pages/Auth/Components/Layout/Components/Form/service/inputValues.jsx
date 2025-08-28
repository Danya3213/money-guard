import {useAuthValuesContext} from "../../../../Context/AuthValuesContext/AuthValuesContext.jsx";

export const useInputValues = (key) => {

    const handleChangeState = (hook, value) => {

        hook((prev) => ({
            ...prev,
            [key]: value
        }))
    }

    const {
        values,
        setValues,
        active,
        setActive,
        errors,
        setErrors
    } = useAuthValuesContext();

    const setValueI = (v) => handleChangeState(setValues, v);
    const setActiveI = (v) => handleChangeState(setActive, v);
    const setErrorI = (v) => handleChangeState(setErrors, v);

    const valueI = values[key];
    const activeI = active[key];
    const errorI = errors[key];

    return {
        value: valueI,
        setValue: setValueI,
        active: activeI,
        setActive: setActiveI,
        error: errorI,
        setError: setErrorI,
        handleChangeState,
    }
}