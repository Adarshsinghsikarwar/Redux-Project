import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setCurrentUser } from "./store/reducers/userSlice";
import Navbar from "./components/Navbar";
import Mainroutees from "./routes/Mainroutees";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      dispatch(setCurrentUser(JSON.parse(saved)));
    }
  }, []);

  return (
    <div>
      <Navbar />
      <Mainroutees />
    </div>
  );
};

export default App;
