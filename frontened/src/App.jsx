import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import SignUp from "./pages/SignUp.jsx";
import SignIn from "./pages/SignIn.jsx";
import RiskPrediction from "./pages/RiskPrediction.jsx";
import SopAssistant from "./pages/SopAssistant.jsx";
import AiAgent from "./pages/AiAgent.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/signin" replace />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signin" element={<SignIn />} />
      <Route element={<AppLayout />}>
        <Route path="/risk" element={<RiskPrediction />} />
        <Route path="/sop" element={<SopAssistant />} />
        <Route path="/agent" element={<AiAgent />} />
      </Route>
      <Route path="*" element={<Navigate to="/signin" replace />} />
    </Routes>
  );
}