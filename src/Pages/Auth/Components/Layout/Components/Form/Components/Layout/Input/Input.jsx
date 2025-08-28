import cl from "./input.module.scss";

export const Input = ({placeholder, img, value, onChange, onFocus, active, error, type="input"}) => {

    return (
        <label className={
            error && active ? cl.labelError : cl.label
        }>
            <img src={img} alt="mail"/>
            <input
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                onFocus={onFocus}
                type={type}
            />
        </label>
    );
};