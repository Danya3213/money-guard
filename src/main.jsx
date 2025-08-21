import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {App} from "./App.jsx";
import {UserInfoProvider} from "./Components/Contexts/UserInfo/UserInfo.jsx";
import {BrowserRouter} from "react-router";

createRoot(document.getElementById("body")).render(
  <StrictMode>
      <UserInfoProvider>
          <BrowserRouter basename="/moneyguard">
              <App />
          </BrowserRouter>
      </UserInfoProvider>
  </StrictMode>
);
