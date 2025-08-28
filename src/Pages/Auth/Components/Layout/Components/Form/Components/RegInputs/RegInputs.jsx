import {LoginInputs} from "../LoginInputs/LoginInputs.jsx";
import {NameInput} from "./Components/NameInput/NameInput.jsx";
import {ConfirmPasswordInput} from "./Components/ConfirmPasswordInput/ConfirmPasswordInput.jsx";

export const RegInputs = () => {

    return (
        <>
            <NameInput/>
            <LoginInputs/>
            <ConfirmPasswordInput/>
        </>
    );
};