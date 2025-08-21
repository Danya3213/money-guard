import {Header} from "../../Components/Header/Header.jsx";
import {Sidebar} from "../../Components/SideBad/Sidebar.jsx";
import {Container} from "../../Components/Container/Container.jsx";
import cl from './PageLayout.module.scss'

export const PageLayout = ({children}) => {

    return (
        <>
            <Header />
            <main className={cl.main}>
                <Container className={cl.container}>
                    <Sidebar />
                    {children}
                </Container>
                <div className={cl.circleContainer}>
                    <div className={cl.circle} />
                    <div className={cl.circle} />
                    <div className={cl.circle} />
                    <div className={cl.circle} />
                    <div className={cl.circle} />
                </div>
            </main>
        </>
    );
};