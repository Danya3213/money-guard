import cl from "./form.module.scss";
import {LoginInputs} from "./Components/LoginInputs/LoginInputs.jsx";
import {RegInputs} from "./Components/RegInputs/RegInputs.jsx";

export const Form = ({haveAccount}) => {

    return (
        <form className={cl.form}>
            {haveAccount ? (
                <LoginInputs/>
            ) : (
                <RegInputs />
            )}
        </form>
    );
};