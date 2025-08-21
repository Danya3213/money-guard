import logo from '../../assets/svgs/logo.svg'
import exit from '../../assets/svgs/exit.svg'
import {Container} from "../Container/Container.jsx";
import cl from './Header.module.scss'
import {useUserInfo} from "../Contexts/UserInfo/UserInfo.jsx";
import {useNavigate} from "react-router";

export const Header = () => {

    const {name, setIsLoggedIn, setName} = useUserInfo();

    const goToPage = useNavigate();

    async function logout() {

        const res = await fetch("http://localhost:4200/api/auth/logout", {
            method: "GET",
            credentials: "include"
        });

        if (res.ok) {

            goToPage("/auth");
            setIsLoggedIn(false);
            setName("");
        }
    }

    return (
        <header className={cl.header}>
            <Container className={cl.inner}>
                <div className={cl.logoContainer}>
                    <img className={cl.logo} src={logo} alt=""/>
                    <h3 className={cl.title}>Money Guard</h3>
                </div>
                <div className={cl.column}>
                    <h4 className={cl.name}>{name}</h4>
                    <div className={cl.border}></div>
                    <button className={cl.button} onClick={logout}>
                        <img className={cl.buttonSvg} src={exit} alt=""/>
                        <h4 className={cl.buttonText}>Exit</h4>
                    </button>
                </div>
            </Container>
        </header>
    );
};