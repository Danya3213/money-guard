import {useUserInfo} from "../Components/Contexts/UserInfo/UserInfo.jsx";
import {useNavigate} from "react-router";
import {useAuthValuesContext} from "../Pages/Auth/Components/Context/AuthValuesContext/AuthValuesContext.jsx";
import {useInputService} from "../Pages/Auth/services/inputService.jsx";
import {useResponse} from "../Components/Contexts/Response/Response.jsx";

export function useAuthService () {

    const {setIsLoggedIn, setName} = useUserInfo();
    const {setIsLoading} = useResponse();
    const goToPage = useNavigate();
    const {values} = useAuthValuesContext();
    const {resetAll} = useInputService();
    const authAPI = "http://localhost:4200/api/auth";

    const authFetch = async (haveAccount, propCallback = () => {}) => {

        setIsLoading(true);
        const { name, email, password } = values;
        const endpoint = haveAccount ? "/login" : "/reg";
        const body = JSON.stringify(
            haveAccount ? { email, password } : { email, password, username: name }
        );

        try {
            const res = await fetch(`${authAPI}${endpoint}`, {
                method: "POST",
                body,
                credentials: "include",
                headers: { "Content-Type": "application/json" },
            });

            const data = await res.json();

            if (res.ok) {
                resetAll();
                propCallback();
                goToPage("/");
                setIsLoggedIn(true);
                setName(data.username);
            }
        } catch (err) {

        } finally {
            setIsLoading(false);
        }
    }

    const login = async (resOkCallback) => {

        await authFetch(true, resOkCallback);
    }

    const registration = async (resOkCallback) => {

        await authFetch(false, resOkCallback);
    }

    const logout = async () => {

        setIsLoading(true);

        try {

            const res = await fetch("http://localhost:4200/api/auth/logout", {
                method: "GET",
                credentials: "include"
            });

            if (res.ok) {

                goToPage("/auth");
                setIsLoggedIn(false);
                setName("");
            }

        }  catch (err)  {

        } finally {

            setIsLoading(false);
        }
    }

    return {
        login,
        registration,
        logout
    }
}