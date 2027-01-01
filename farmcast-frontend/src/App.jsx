import React, { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import Cookies from "universal-cookie";
import Home from "./pages/Home";
import Notfound from "./pages/Notfound";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Forecast from "./pages/Forecast";
import SavedDates from "./pages/SavedDates";
import Profile from "./pages/Profile";
import AuthGuard from "./auth/AuthGuard";
import GuestGuard from "./auth/GuestGuard";
import api from "./api/client";
import { clearSession } from "./api/session";
import { clearFarm, setProfile, setSavedDates } from "./redux/farmSlice";

const App = () => {

  useLocation();

  const cookies = new Cookies();
  const token = cookies.get("token");

  const dispatch = useDispatch();


  useEffect(() => {
    if (!token) {
      dispatch(clearFarm());
      return;
    }

    const loadFarm = async () => {
      try {
       
        const [profileRes, datesRes] = await Promise.all([
          api.get("/profile"),
          api.get("/dates"),
        ]);

        dispatch(setProfile(profileRes.data.data));
        dispatch(setSavedDates(datesRes.data.data));
      } catch (error) {
        console.log(error);

        if (error.response?.status === 401) {
          clearSession();

          window.location.replace("/login");
        }
      }
    };

    loadFarm();
  }, [token, dispatch]);

  return (
    <>
      <Navbar token={token} />
      <Routes>
        <Route index element={<Home token={token} />} />

        <Route element={<GuestGuard token={token} redirectPath="/dashboard" />}>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Route>

        <Route element={<AuthGuard token={token} redirectPath="/login" />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/forecast" element={<Forecast />} />
          <Route path="/saved" element={<SavedDates />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

   
        <Route path="*" element={<Notfound />} />
      </Routes>
    </>
  );
};

export default App;
