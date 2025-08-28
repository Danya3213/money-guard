import {Input} from "../../../Layout/Input/Input.jsx";
import lock from "../../../../../../../../../../assets/svgs/lock.svg";
import {validatePassword} from "../../../../../../../../services/validationService.js";
import {useInputValues} from "../../../../service/inputValues.jsx";

export const PasswordInput = () => {

    const {
        value,
        setValue,
        active,
        setActive,
        error,
        setError,
    } = useInputValues("password");

    return (
        <Input placeholder={"Password"} img={lock} value={value} onChange={(e) => {
            setValue(e.target.value);
            setError(!validatePassword(e.target.value));
        }} onFocus={() => setActive(true)} active={active} error={error} type="password" />
    );
};