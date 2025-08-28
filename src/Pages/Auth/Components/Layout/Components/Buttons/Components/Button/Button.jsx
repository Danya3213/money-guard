import cl from "./button.module.scss";

export const Button = ({onClick, children}) => {

    return (
        <button className={cl.button} onClick={onClick}>{children}</button>
    );
};