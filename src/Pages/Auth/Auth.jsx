import {useEffect, useState} from "react";
import cl from './auth.module.scss'
import {useInputService} from "./services/inputService.jsx";
import {AuthLayout} from "./Components/Layout/AuthLayout.jsx";

export const Auth = () => {

    const [ haveAccount, setHaveAccount ] = useState(true);

    const {resetAll} = useInputService();

    useEffect(() => resetAll(), [haveAccount]);

    // useEffect(() => {
    //     setTimeout(() => {
    //         clearFields();
    //
    //     }, 400);
    //
    // }, [haveAccount]);

    return (
        <main className={haveAccount ? cl.main : cl.mainAlt}>
            <AuthLayout active={haveAccount} haveAccount={true} setHaveAccount={setHaveAccount} />
            <AuthLayout active={!haveAccount} haveAccount={false} setHaveAccount={setHaveAccount} />
        </main>
    );
};