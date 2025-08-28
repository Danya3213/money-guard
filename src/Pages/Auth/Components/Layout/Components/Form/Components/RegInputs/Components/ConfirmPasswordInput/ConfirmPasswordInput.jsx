import {Input} from "../../../Layout/Input/Input.jsx";
import lock from "../../../../../../../../../../assets/svgs/lock.svg";
import {validateConfirmPassword} from "../../../../../../../../services/validationService.js";
import {useInputValues} from "../../../../service/inputValues.jsx";

export const ConfirmPasswordInput = () => {

    const {
        value,
        setValue,
        active,
        setActive,
        error,
        setError,
    } = useInputValues("confirmPassword");

    const {
        value: passwordValue,
    } = useInputValues("password");

    return (
        <Input placeholder={"Confirm password"} img={lock} value={value} onChange={(e) => {
            setValue(e.target.value);
            setError(!validateConfirmPassword(e.target.value, passwordValue));
        }} onFocus={() => setActive(true)} active={active} error={error} type="password" />
    );
};