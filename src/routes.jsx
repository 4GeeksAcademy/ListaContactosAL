import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { Profile } from "./pages/Profile";
import { CreateProfile } from "./pages/CreateProfile";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>}>
      <Route path="/" element={<Home />} />
      <Route path="/create" element={<CreateProfile />} />
      <Route path="/edit/:theId" element={<CreateProfile />} />
      <Route path="/profile/:theId" element={<Profile />} />
    </Route>
  )
);