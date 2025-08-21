import {useEffect, useState} from "react";
import cl from './auth.module.scss'
import logo from '../../assets/svgs/logo.svg'
import user from "../../assets/svgs/user.svg";
import mail from "../../assets/svgs/mail.svg";
import lock from "../../assets/svgs/lock.svg";
import {useUserInfo} from "../../Components/Contexts/UserInfo/UserInfo.jsx";
import {useNavigate} from "react-router";

export const Auth = () => {
    const goToPage = useNavigate();
    const [haveAccount, setHaveAccount] = useState(true);
    const {setIsLoggedIn, setName: setUsername} = useUserInfo();

    // Login state
    const [loginValue, setLoginValue] = useState({
        email: "",
        password: "",
    });
    const {emailL, passwordL} = loginValue;
    const setEmailL = (v) => setLoginValue({...loginValue, email: v});
    const setPasswordL = (v) => setLoginValue({...loginValue, password: v});

    const [logActive, setLogActive] = useState({
        email: false,
        password: false,
    })

    const [logError, setLogError] = useState({
        email: true,
        password: true,
    })

    // Registration state
    const [regValue, setRegValue] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    })

    const [regActive, setRegActive] = useState({
        name: false,
        email: false,
        password: false,
        confirmPassword: false,
    })

    const [regError, setRegError] = useState({
        name: true,
        email: true,
        password: true,
        confirmPassword: true,
    })

    useEffect(() => {
        setHaveAccount(true)
    }, [])

    function clearFields() {
        setRegValue({
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
        });
        setLoginValue({
            email: "",
            password: "",
        });

        // Reset errors and active states
        setLogError({email: true, password: true});
        setRegError({name: true, email: true, password: true, confirmPassword: true});
        setLogActive({email: false, password: false});
        setRegActive({name: false, email: false, password: false, confirmPassword: false});
    }

    useEffect(() => {
        clearFields();
    }, [])

    useEffect(() => {
        setTimeout(() => {
            clearFields();

        }, 400);

    }, [haveAccount]);

    const validateEmail = (email) => {
        if (!email || email.trim() === '') return false;
        return email.match(
            /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        );
    };

    const validatePassword = (password) => {
        if (!password || password.trim() === '') return false;
        // Minimum 8 characters and at least 1 digit
        return password.length >= 8 && /\d/.test(password);
    };

    async function login() {

        setLogActive({
            email: true,
            password: true,
        })

        if (!logError.email && !logError.password) {
            console.log('login')
            const res = await fetch("http://localhost:4200/api/auth/login", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    email: loginValue.email,
                    password: loginValue.password,
                }),
                credentials: "include"
            });
            if (res.ok) {
                goToPage("/");
                setIsLoggedIn(true);
                const user = await res.json();
                setUsername(user.username);
                clearFields();
            } else {
                const {message, error} = await res.json();
            }
        }
    }

    async function register() {

        setRegActive({
            name: true,
            email: true,
            password: true,
            confirmPassword: true
        });

        if (!regError.name && !regError.email && !regError.password && !regError.confirmPassword) {
            const res = await fetch("http://localhost:4200/api/auth/reg", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    username: regValue.name,
                    password: regValue.password,
                    email: regValue.email,
                }),
                credentials: "include"
            });
            if (res.ok) {
                goToPage("/");
                setIsLoggedIn(true);
                const user = await res.json();
                setUsername(user.username);
                clearFields();
            } else {
                const {message, error} = await res.json();
            }
        }
    }

    return (
        <main className={haveAccount ? cl.main : cl.mainAlt}>
            {/* Login Form */}
            <div className={haveAccount ? cl.innerLoginActive : cl.innerLogin}>
                <div>
                    <img src={logo} alt="logo"/>
                    <h3 className={cl.title}>Money Guard</h3>
                </div>
                <form className={cl.form}>
                    <label className={
                        logError.email && logActive.email ? cl.labelError : cl.label
                    }>
                        <img src={mail} alt="mail"/>
                        <input
                            className={cl.input}
                            placeholder="E-mail"
                            value={emailL}
                            onChange={(e) => {
                                setEmailL(e.target.value);
                                setLogError({...logError, email: !validateEmail(e.target.value)});
                            }}
                            onClick={() => setLogActive({...logActive, email: true})}
                            onFocus={() => setLogActive({...logActive, email: true})}
                        />
                    </label>
                    <label className={
                        logError.password && logActive.password ? cl.labelError : cl.label
                    }>
                        <img src={lock} alt="lock"/>
                        <input
                            className={cl.input}
                            placeholder="Password"
                            type="password"
                            value={passwordL}
                            onChange={(e) => {
                                setPasswordL(e.target.value);
                                setLogError({...logError, password: !validatePassword(e.target.value)});
                            }}
                            onClick={() => setLogActive({...logActive, password: true})}
                            onFocus={() => setLogActive({...logActive, password: true})}
                        />
                    </label>
                </form>
                <div className={cl.buttonContainer}>
                    <button className={cl.button} onClick={login}>Log in</button>
                    <button className={cl.buttonWhite} onClick={() => setHaveAccount(false)}>Register</button>
                </div>
            </div>

            {/* Registration Form */}
            <div className={haveAccount ? cl.innerReg : cl.innerRegActive}>
                <div>
                    <img src={logo} alt="logo"/>
                    <h3 className={cl.title}>Money Guard</h3>
                </div>
                <form className={cl.form}>
                    <label className={
                        regError.name && regActive.name ? cl.labelError : cl.label
                    }>
                        <img src={user} alt="user"/>
                        <input
                            className={cl.input}
                            placeholder="Name"
                            value={regValue.name}
                            onChange={(e) => {
                                setRegValue({...regValue, name: e.target.value});
                                setRegError({...regError, name: e.target.value.length < 4});
                            }}
                            onClick={() => setRegActive({...regActive, name: true})}
                            onFocus={() => setRegActive({...regActive, name: true})}
                        />
                    </label>
                    <label className={
                        regError.email && regActive.email ? cl.labelError : cl.label
                    }>
                        <img src={mail} alt="mail"/>
                        <input
                            className={cl.input}
                            placeholder="E-mail"
                            value={regValue.email}
                            onChange={(e) => {
                                setRegValue({...regValue, email: e.target.value});
                                setRegError({...regError, email: !validateEmail(e.target.value)});
                            }}
                            onClick={() => setRegActive({...regActive, email: true})}
                            onFocus={() => setRegActive({...regActive, email: true})}
                        />
                    </label>
                    <label className={
                        regError.password && regActive.password ? cl.labelError : cl.label
                    }>
                        <img src={lock} alt="lock"/>
                        <input
                            className={cl.input}
                            placeholder="Password"
                            type="password"
                            value={regValue.password}
                            onChange={(e) => {
                                setRegValue({...regValue, password: e.target.value});
                                setRegError({...regError, password: !validatePassword(e.target.value)});
                            }}
                            onClick={() => setRegActive({...regActive, password: true})}
                            onFocus={() => setRegActive({...regActive, password: true})}
                        />
                    </label>
                    <label className={
                        regError.confirmPassword && regActive.confirmPassword ? cl.labelError : cl.label
                    }>
                        <img src={lock} alt="lock"/>
                        <input
                            className={cl.input}
                            placeholder="Confirm password"
                            type="password"
                            value={regValue.confirmPassword}
                            onChange={(e) => {
                                setRegValue({...regValue, confirmPassword: e.target.value});
                                setRegError({...regError, confirmPassword: e.target.value !== regValue.password || e.target.value === ''});
                            }}
                            onClick={() => setRegActive({...regActive, confirmPassword: true})}
                            onFocus={() => setRegActive({...regActive, confirmPassword: true})}
                        />
                    </label>
                </form>
                <div className={cl.buttonContainer}>
                    <button className={cl.button} onClick={register}>Register</button>
                    <button className={cl.buttonWhite} onClick={() => setHaveAccount(true)}>Log In</button>
                </div>
            </div>
        </main>
    );
};