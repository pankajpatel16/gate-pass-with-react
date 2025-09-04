import { Route, Routes } from "react-router";
import GatePass from "./Components/gatePass";
import Hod from "./Components/Hod";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import ThankYou from "./Components/thankYou";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element=<Login /> />
        <Route path="/signup" element=<Signup /> />
        <Route path="/main" element=<GatePass /> />
        <Route path="thank" element=<ThankYou /> />
        <Route path="/hod" element=<Hod /> />
      </Routes>
    </>
  );
};

export default App;
