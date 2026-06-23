import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminLogin from "./AdminLogin";
import Home from "./Home";
import Dashboard from "./Dashboard";
import Messages from "./Messages";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login First */}
        <Route
          path="/"
          element={<AdminLogin />}
        />

        {/* Portfolio */}
        <Route
          path="/home"
          element={<Home />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Messages */}
        <Route
          path="/messages"
          element={<Messages />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;