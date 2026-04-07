import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./components/Dashboard";
import LocalUserList from "./components/LocalUserList";
import UserList from "./components/UserList";
import FakePostList from "./components/FakePostList";

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/local" element={<LocalUserList />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/posts" element={<FakePostList />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;