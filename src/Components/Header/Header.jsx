import {Container} from "../Container/Container.jsx";
import cl from './header.module.scss'
import {Logo} from "./Components/Logo/Logo.jsx";
import {Name} from "./Components/Name/Name.jsx";
import {Button} from "./Components/Button/Button.jsx";
import {Border} from "./Components/Border/Border.jsx";

export const Header = () => {

    return (
        <header className={cl.header}>
            <Container className={cl.inner}>
                <Logo/>
                <div className={cl.column}>
                    <Name/>
                    <Border/>
                    <Button/>
                </div>
            </Container>
        </header>
    );
};