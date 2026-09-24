import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { user } from "../api/user.api";

interface User {
  _id: string;
  Username: string;
  Email: string;
  Avatar: string;
  role: string;
}

interface AuthContextType {
  userdata: User | null;
  loading: boolean;
  setUserdata: Dispatch<SetStateAction<User | null>>;
  fetchUser: () => Promise<void>;
  clearUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userdata, setUserdata] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setUserdata(null);
      setLoading(false);
      return;
    }

    try {
      const data = await user();
      setUserdata(data.user);
    } catch {
      setUserdata(null);
    } finally {
      setLoading(false);
    }
  };

  const clearUser = () => {
    setUserdata(null);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        userdata,
        loading,
        setUserdata,
        fetchUser,
        clearUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};


export {useAuth}