import {Input} from "../../../Layout/Input/Input.jsx";
import mail from "../../../../../../../../../../assets/svgs/mail.svg";
import {validateEmail} from "../../../../../../../../services/validationService.js";
import {useInputValues} from "../../../../service/inputValues.jsx";

export const EmailInput = () => {

    const {
        value,
        setValue,
        active,
        setActive,
        error,
        setError,
    } = useInputValues("email");

    return (
        <Input placeholder={"E-mail"} img={mail} value={value} onChange={(e) => {
            setValue(e.target.value);
            setError(!validateEmail(e.target.value));
        }} onFocus={() => setActive(true)} active={active} error={error}/>
    );
};