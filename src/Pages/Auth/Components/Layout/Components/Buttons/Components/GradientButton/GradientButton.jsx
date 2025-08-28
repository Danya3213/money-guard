import cl from "./gradient.module.scss";

export const GradientButton = ({onClick, children}) => {

    return (
        <button className={cl.buttonGradient} onClick={onClick}>{children}</button>
    );
};