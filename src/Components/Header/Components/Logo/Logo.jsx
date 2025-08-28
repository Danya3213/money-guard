import cl from "./logo.module.scss";
import logo from "../../../../assets/svgs/logo.svg";

export const Logo = () => {

    return (
        <div className={cl.logoContainer}>
            <img className={cl.logo} src={logo} alt=""/>
            <h3 className={cl.title}>Money Guard</h3>
        </div>
    );
};