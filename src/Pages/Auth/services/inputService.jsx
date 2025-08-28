import {useAuthValuesContext} from "../Components/Context/AuthValuesContext/AuthValuesContext.jsx";

export const useInputService = () => {

    const {inputs, active, errors, setValues, setActive, setErrors} = useAuthValuesContext();

    const loginFields = ['email', 'password'];
    const regFields = Object.keys(active);

    const checkFields = (f, obj, v) => {

        return f.every(k => obj[k] === v);
    }

    const checkActive = (f) => {

        return checkFields(f, active, true);
    }

    const checkErrors = (f) => {

        return checkFields(f, errors, false);
    }

    const isEverythingOk = (haveAccount) => {
        if (haveAccount) {

            return checkActive(loginFields) && checkErrors(loginFields);

        } else {

            return checkActive(regFields) && checkErrors(regFields);
        }
    }

    const activateAll = () => {

        const allTrue = Object.fromEntries(
            Object.keys(active).map(k => [k, true])
        );

        setActive(allTrue);
    }

    const resetAll = () => {

        setValues({
            ...inputs(""),
        });

        setActive({
            ...inputs(false),
        });

        setErrors({
            ...inputs(true),
        });
    }

    return {
        isEverythingOk,
        activateAll,
        resetAll
    }
}