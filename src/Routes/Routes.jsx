import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import Home from "../pages/Home/Home";
import Apps from "../pages/Apps/Apps";
import Installation from "../pages/Installation/Installation";

import AppDetail from "../pages/appDetail/AppDetail";
import Error from "../components/Error/Error";
import Apperror from "../components/Apperror/Apperror";
export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement:<Error/>,

    children: [
      { index: true, Component: Home, loader: () => fetch("dataa.json") },
      { path: "apps", Component: Apps,errorElement:<Apperror/>, loader: () => fetch("dataa.json") },
      { path: "appDetail/:id", Component: AppDetail,loader: () => fetch("dataa.json")},
      { path: "installation", Component: Installation,loader: () => fetch("dataa.json") },
      
    ],
  },
]);
