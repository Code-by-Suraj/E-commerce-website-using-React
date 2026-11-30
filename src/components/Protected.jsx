import { Navigate } from "react-router-dom";
import { useStore } from "../Store";

export default function Protected({ children }) {
  const { user } = useStore();

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
}
