import {Route, Routes} from 'react-router'
import {Auth} from "./Pages/Auth/Auth.jsx";
import {useUserInfo} from './Components/Contexts/UserInfo/UserInfo.jsx'
import {useEffect} from "react";
import './index.scss';
import {Transactions} from "./Pages/Transactions/Transactions.jsx";
import {AuthValueProvider} from "./Pages/Auth/Components/Context/AuthValuesContext/AuthValuesContext.jsx";
import {useTokenService} from "./api/tokenServices.jsx";
import {Preloader} from "./Components/Preloader/Preloader.jsx";
import {Loading} from "./Components/Modals/Loading/Loading.jsx";

export const App = () => {

    const {isLoggedIn} = useUserInfo();
    const {checkToken} = useTokenService();

    useEffect(() => {

        checkToken();
    }, []);

    return (
        <>
            <Preloader/>
            <Loading/>
            <Routes>
                {isLoggedIn ? (
                    <Route path="/" element={<Transactions/>}/>
                ) : (
                    <Route path="/auth" element={<AuthValueProvider><Auth/></AuthValueProvider>}/>
                )}
            </Routes>
        </>
    );
};