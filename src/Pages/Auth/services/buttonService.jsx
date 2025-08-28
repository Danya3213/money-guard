import {useInputService} from "./inputService.jsx";
import {useAuthService} from "../../../api/authServices.jsx";

export function useButtonService() {

    const {isEverythingOk, activateAll} = useInputService();
    const {login, registration} = useAuthService();

    async function authLayout(haveAccount, callBack) {

        if (isEverythingOk(haveAccount)) {

            await callBack();
        } else {

            activateAll();
        }
    }

    async function handleLogin() {

        await authLayout(true, async () => {
            await login(() => {
                console.log('login')
            })
        });
    }

    async function handleReg() {

        await authLayout(false, async () => {
            await registration(() => {
                console.log('registration')
            });
        });
    }

    return {
        handleLogin,
        handleReg,
    }
}