import { useState } from "react";
import { RouterProvider } from "react-router";
import { ThemeProvider } from "./context/ThemeContext";
import { router } from "./routes";
import { Login } from "./pages/Login";
import { RoleProvider } from "./context/RoleContext";
import { AccessibilityProvider } from "./context/AccessibilityContext";
import { getCurrentUser } from "../api";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(() => getCurrentUser());
  const [status] = useState("ready");

  const handleLogin = async (loggedInUser) => {
    setUser(loggedInUser);
  };

  if (status === "checking") {
    return (
      <ThemeProvider defaultTheme="system">
        <div className="app-loading">Duke u ngarkuar…</div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider defaultTheme="system">
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : (
        <RoleProvider initialRole={user.role}>
          <AccessibilityProvider>
            <RouterProvider router={router} />
          </AccessibilityProvider>
        </RoleProvider>
      )}
    </ThemeProvider>
  );
}
