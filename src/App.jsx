import {Route, Routes, useNavigate} from 'react-router'
import {Auth} from "./Pages/Auth/Auth.jsx";
import {useUserInfo} from './Components/Contexts/UserInfo/UserInfo.jsx'
import {useEffect} from "react";
import './index.scss';
import {Transactions} from "./Pages/Transactions/Transactions.jsx";

export const App = () => {

    const {isLoggedIn, setIsLoggedIn, setName} = useUserInfo();

    const goToPage = useNavigate();

    useEffect(() => {

        const checkToken = async () => {
            try {
                const res = await fetch("http://localhost:4200/api/auth/check", {
                    method: "GET",
                    credentials: "include",
                });

                if (res.ok) {

                    setIsLoggedIn(true);
                    goToPage("/");
                    setName(await res.text());
                } else {

                    goToPage("/auth");
                    setIsLoggedIn(false);
                }
            } catch (error) {

                setIsLoggedIn(false);
                goToPage("auth");
            }
        };

        checkToken();
    }, []);

    return (
        <>
            <Routes>
                <Route path="/auth" element={!isLoggedIn ? <Auth/> : ''}/>
                <Route path="" element={<Transactions/>}/>
            </Routes>
        </>
    );
};