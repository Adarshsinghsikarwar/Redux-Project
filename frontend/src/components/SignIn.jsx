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
      navigate("/");
    }
  };

  return (
    <div className="w-full mt-20 max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl border border-slate-100">
      <h1 className="text-2xl font-bold text-slate-700 mb-6">Sign In </h1>
      <Form type="signin" submitHandler={handleSubmit} />
      
      <div className="mt-8 pt-6 border-t border-slate-100 text-sm">
        <p className="font-semibold text-slate-500 mb-3 uppercase tracking-wider text-xs">Demo Credentials</p>
        
        <div className="space-y-4">
          <div className="bg-amber-50 p-3 rounded-lg border border-amber-100">
            <p className="text-amber-800 font-bold text-xs uppercase mb-1">Admin Access</p>
            <p className="text-amber-700"><span className="font-medium">Email:</span> adarshsikarwar@gmail.com</p>
            <p className="text-amber-700"><span className="font-medium">Pass:</span> 123456</p>
          </div>
          
          <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100">
            <p className="text-indigo-800 font-bold text-xs uppercase mb-1">Simple User</p>
            <p className="text-indigo-700"><span className="font-medium">Email:</span> krishnasingh@gmail.com</p>
            <p className="text-indigo-700"><span className="font-medium">Pass:</span> 123456</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
