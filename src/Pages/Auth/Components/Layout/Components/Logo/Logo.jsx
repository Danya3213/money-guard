import logo from "../../../../../../assets/svgs/logo.svg";
import cl from "./logo.module.scss";

export const Logo = () => {

    return (
        <div>
            <img src={logo} alt="logo"/>
            <h3 className={cl.title}>Money Guard</h3>
        </div>
    );
};