import { api } from "../../api/AxiosConfig";
import { toast } from "react-toastify";
import { setCurrentUser } from "../reducers/userSlice";

export const asyncSignUp = (data) => async (dispatch) => {
  try {
    await api.post("/users", data);
    toast.success("User created successfully");
  } catch (err) {
    toast.error("Something went wrong");
  }
};

export const getUser = (data) => async () => {
  try {
    const res = await api.get(
      `/users?email=${data.email}&password=${data.password}`,
    );
    return res.data;
  } catch (err) {
    toast.error("Invalid credentials");
  }
};

export const asyncSignIn = (data) => async (dispatch) => {
  try {
    const res = await api.get(`/users?email=${data.email}`);
    if (res.data.length > 0) {
      const user = res.data[0];
      if (user.password === data.password) {
        toast.success("User logged in successfully");
        dispatch(setCurrentUser(user));
        return user;
      }
    }
    toast.error("Invalid email or password");
    return null;
  } catch (err) {
    toast.error("Something went wrong");
    return null;
  }
};
