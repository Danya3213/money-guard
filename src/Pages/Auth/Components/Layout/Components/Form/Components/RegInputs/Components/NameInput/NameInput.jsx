import {Input} from "../../../Layout/Input/Input.jsx";
import user from "../../../../../../../../../../assets/svgs/user.svg";
import {validateName} from "../../../../../../../../services/validationService.js";
import {useInputValues} from "../../../../service/inputValues.jsx";

export const NameInput = () => {

    const {
        value,
        setValue,
        active,
        setActive,
        error,
        setError,
    } = useInputValues("name");

    return (
        <Input placeholder={"Name"} img={user} value={value} onChange={(e) => {
            setValue(e.target.value);
            setError(!validateName(e.target.value));
        }} onFocus={() => setActive(true)} active={active} error={error}/>
    );
};