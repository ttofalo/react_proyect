import { Children } from 'react';
import './App.css'
import ErrorPage from './pages/ErrorPage';
import Home from './pages/Home'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import PokemonDetalle from './pages/PokemonDetalle';

const router = createBrowserRouter([
  { path: "/", element: <Home />, errorElement: <ErrorPage/> },
  { path: "/pokemon/:id", element: <PokemonDetalle /> }
]);

function App(){
  return(
    <RouterProvider router={router} />
  )
}
export default App
