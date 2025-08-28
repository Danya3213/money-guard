import {useUserInfo} from "../Components/Contexts/UserInfo/UserInfo.jsx";
import {useNavigate} from "react-router";

export function useTokenService () {

    const goToPage = useNavigate();
    const {setIsLoggedIn, setName} = useUserInfo();
    const authAPI = "http://localhost:4200/api/auth";

    const checkToken = async () => {
        try {
            const res = await fetch(`${authAPI}/check`, {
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
            goToPage("/auth");
        }
    };

    return {
        checkToken,
    }
}