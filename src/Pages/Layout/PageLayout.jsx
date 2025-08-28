import {Header} from "../../Components/Header/Header.jsx";
import {Sidebar} from "../../Components/SideBad/Sidebar.jsx";
import {Container} from "../../Components/Container/Container.jsx";
import cl from './PageLayout.module.scss'
import {AuthValueProvider} from "../Auth/Components/Context/AuthValuesContext/AuthValuesContext.jsx";
import {Circles} from "./Components/Circles/Circles.jsx";

export const PageLayout = ({children}) => {

    return (
        <>
            <AuthValueProvider><Header /></AuthValueProvider>
            <main className={cl.main}>
                <Container className={cl.container}>
                    <Sidebar />
                    {children}
                </Container>
                <Circles/>
            </main>
        </>
    );
};