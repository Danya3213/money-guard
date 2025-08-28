import cl from "./button.module.scss";
import exit from "../../../../assets/svgs/exit.svg";
import {useAuthService} from "../../../../api/authServices.jsx";

export const Button = () => {

    const {logout} = useAuthService();

    return (
        <button className={cl.button} onClick={logout}>
            <img src={exit} alt=""/>
            <h4 className={cl.buttonText}>Exit</h4>
        </button>
    );
};