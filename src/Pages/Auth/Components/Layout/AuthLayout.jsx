import cl from "./authLayout.module.scss";
import {Logo} from "./Components/Logo/Logo.jsx";
import {Form} from "./Components/Form/Form.jsx";
import {Buttons} from "./Components/Buttons/Buttons.jsx";

export const AuthLayout = ({active, haveAccount, setHaveAccount}) => {

    const className = () => {

        if (haveAccount) {

            if (active) {

                return cl.innerLoginActive
            } else {

                return cl.innerLogin
            }
        } else {

            if (active) {

                return cl.innerRegActive
            } else {

                return cl.innerReg
            }
        }
    }

    return (
        <div className={className()}>
            <Logo/>
            <Form haveAccount={haveAccount}/>
            <Buttons haveAccount={haveAccount} setHaveAccount={setHaveAccount} />
        </div>
    );
};