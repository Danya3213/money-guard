import cl from "./buttons.module.scss";
import {useButtonService} from "../../../../services/buttonService.jsx";
import {GradientButton} from "./Components/GradientButton/GradientButton.jsx";
import {Button} from "./Components/Button/Button.jsx";

export const Buttons = ({setHaveAccount, haveAccount}) => {

    const {handleLogin, handleReg} = useButtonService();

    return (
        <div className={cl.buttonContainer}>
            {
                haveAccount ? (
                    <>
                        <GradientButton onClick={handleLogin}>Log in</GradientButton>
                        <Button onClick={() => setHaveAccount(false)}>Register</Button>
                    </>
                ) : (
                    <>
                        <GradientButton onClick={handleReg}>Register</GradientButton>
                        <Button onClick={() => setHaveAccount(true)}>Log in</Button>
                    </>
                )
            }
        </div>
    );
};