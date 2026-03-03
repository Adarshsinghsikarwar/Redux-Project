import { Form } from "./common/Form";
import { useDispatch } from "react-redux";
import { asyncSignIn } from "../store/actions/userActions";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleSubmit = async (data) => {
    const user = await dispatch(asyncSignIn(data));
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/");
    }
  };

  return (
    <div className="w-full mt-20 max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl border border-slate-100">
      <h1 className="text-2xl font-bold text-slate-700 mb-6">Sign In </h1>
      <Form type="signin" submitHandler={handleSubmit} />
    </div>
  );
};

export default SignIn;
