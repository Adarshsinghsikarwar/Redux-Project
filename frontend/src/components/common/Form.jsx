import { useForm } from "react-hook-form";
import Button from "./Button";
import { Link } from "react-router-dom";

export const Form = ({ type, submitHandler }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="flex flex-col gap-5 w-full max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl border border-slate-100"
    >
      {type === "signup" && (
        <div className="space-y-1">
          <label className="text-sm font-semibold text-slate-700 ml-1">
            Name
          </label>
          <input
            {...register("name", { required: "Name is required" })}
            type="text"
            placeholder="Enter your name"
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-400 text-slate-700"
          />
          {errors.name && (
            <p className="text-xs font-medium text-red-500 mt-1 ml-1">
              {errors.name.message}
            </p>
          )}
        </div>
      )}

      <div className="space-y-1">
        <label className="text-sm font-semibold text-slate-700 ml-1">
          Email
        </label>
        <input
          {...register("email", { required: "Email is required" })}
          type="email"
          placeholder="Enter your email"
          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-400 text-slate-700"
        />
        {errors.email && (
          <p className="text-xs font-medium text-red-500 mt-1 ml-1">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label className="text-sm font-semibold text-slate-700 ml-1">
          Password
        </label>
        <input
          {...register("password", { required: "Password is required" })}
          type="password"
          placeholder="Enter your password"
          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-400 text-slate-700"
        />
        {errors.password && (
          <p className="text-xs font-medium text-red-500 mt-1 ml-1">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="pt-2">
        <Button type="submit" title="Submit" />
      </div>
      <p>
        {type == "signup" ? (
          <>
            Already have an account?{" "}
            <Link
              className="text-indigo-600 cursor-pointer"
              to="/profile/signin"
            >
              Sign In
            </Link>
          </>
        ) : (
          <>
            Don't have an account?{" "}
            <Link
              className="text-indigo-600 cursor-pointer"
              to="/profile/signup"
            >
              Sign Up
            </Link>
          </>
        )}
      </p>
    </form>
  );
};
