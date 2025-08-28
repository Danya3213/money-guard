export const validateName = (name) => {
    if (!name) return false;
    return name.length >= 4;
};

export const validateEmail = (email) => {
    if (!email || email.trim() === '') return false;
    return email.match(
        /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
};

export const validatePassword = (password) => {
    if (!password || password.trim() === '') return false;
    return password.length >= 8 && /\d/.test(password);
};

export const validateConfirmPassword = (confirmPassword, password) => {
    if (!confirmPassword || confirmPassword.trim() === '') return false;
    if (confirmPassword !== password) return false;
    return confirmPassword.length >= 8 && /\d/.test(confirmPassword);
};