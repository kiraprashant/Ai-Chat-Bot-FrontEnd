import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import Authorised from "../../pages/Authorised";

const ProtectedRoute = () => {
  const { User, Loading } = useSelector(
    (state) => state.UserData
  );


  if (!User) {
    return <Authorised />;
  }

  return <Outlet />;
};

export default ProtectedRoute;