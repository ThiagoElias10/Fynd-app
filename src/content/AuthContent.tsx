import { createContext, useContext, useState, type ReactNode } from "react";

const ADMIN_EMAIL = "admin@fynd.com";
const ADMIN_SENHA = "admin2026"; 

type AuthContentType = {
    isAdmin: boolean;
    entrar: (email: string, senha: string) => boolean;
    sair: () => void;
};

const AuthContext = createContext<AuthContentType>({
  isAdmin: false,
  entrar: () => false,
  sair: () => {},
});

export function AuthProvider({children}: {children: ReactNode}) {
    const [isAdmin, setIsAdmin] = useState(false);

    function entrar (email: string, senha: string){
        const ok = email.trim().toLowerCase() === ADMIN_EMAIL && senha === ADMIN_SENHA;
        setIsAdmin(ok);
        return ok;
    }

    function sair () {
        setIsAdmin(false);
    }

    return (
        <AuthContext.Provider value={{isAdmin, entrar, sair}}>{children}</AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);