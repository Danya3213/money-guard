import cl from "./name.module.scss";
import {useUserInfo} from "../../../Contexts/UserInfo/UserInfo.jsx";

export const Name = () => {

    const {name} = useUserInfo();

    return (
        <h4 className={cl.name}>{name}</h4>
    );
};