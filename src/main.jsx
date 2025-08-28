import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {App} from "./App.jsx";
import {UserInfoProvider} from "./Components/Contexts/UserInfo/UserInfo.jsx";
import {BrowserRouter} from "react-router";
import {ResponseProvider} from "./Components/Contexts/Response/Response.jsx";

createRoot(document.getElementById("body")).render(
    <StrictMode>
        <UserInfoProvider>
            <ResponseProvider>
                <BrowserRouter basename="/moneyguard">
                    <App/>
                </BrowserRouter>
            </ResponseProvider>
        </UserInfoProvider>
    </StrictMode>
);
