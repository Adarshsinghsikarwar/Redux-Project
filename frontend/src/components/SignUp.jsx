import { Form } from "./common/Form";
import { useDispatch } from "react-redux";
import { asyncSignUp } from "../store/actions/userActions";
import { nanoid } from "nanoid";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { api } from "../api/AxiosConfig";

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const submitHandler = async (user) => {
    user.id = nanoid();
    user.isAdmin = false;
    user.wishlist = [];
    user.cart = [];
    user.orders = [];

    try {
      const res = await api.get(`/users?email=${user.email}`);
      if (res.data.length > 0) {
        toast.error("User already exists");
        navigate("/profile/signin");
        return;
      }
      await dispatch(asyncSignUp(user));
      navigate("/profile/signin");
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="w-full mt-20 max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl border border-slate-100">
      <h1 className="text-2xl font-bold text-slate-700 mb-6">Sign Up</h1>
      <Form type="signup" submitHandler={submitHandler} />
    </div>
  );
};

export default SignUp;
