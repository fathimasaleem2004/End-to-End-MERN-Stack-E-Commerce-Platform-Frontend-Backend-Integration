import { useDispatch } from "react-redux";
import { loginUser } from "../redux/thunks/authThunks";

export default function Login() {

  const dispatch = useDispatch();

  const handleLogin = () => {

    dispatch(
      loginUser({
        email: "fathima2004@gmail.com",
        password: "123456",
      })
    );

  };

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
}