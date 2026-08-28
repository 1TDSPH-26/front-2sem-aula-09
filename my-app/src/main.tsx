import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
<<<<<<< HEAD
import './globals.css'

//Importando os objetos do react rounter
import {createBrowserRouter, RouterProvider } from 'react-router';

//importando os componentes de rotas
=======
import "./globals.css";

//Importando os objetos do react-router
import { createBrowserRouter,RouterProvider } from 'react-router';

//Importando os componentes de rotas
>>>>>>> origin/feature/boiler-plate-pf0670
import Home from './routes/Home/index.tsx';
import Produtos from './routes/Produtos/index.tsx';
import EditarProdutos from './routes/EditarProdutos/index.tsx';
import Error from './routes/Error/index.tsx';

<<<<<<< HEAD

//Criando o vetor de objetos com rotas
const router = createBrowserRouter ([
{path: "/", element: <App/>, errorElement: <Error/>, children: [
{path: "/", element: <Home/>},
{path: "/produtos", element: <Produtos/>},
{path: "/editar-produtos/:id", element: <EditarProdutos/>}, 
]}]);

createRoot(document.getElementById('root')!).render(
<StrictMode>
  <RouterProvider router={router} />
</StrictMode>,
)
=======
//Criando o vetor de objetos com rotas
const router = createBrowserRouter([
  {path: "/", element:<App/>, errorElement:<Error/>, children:[
    {path: "/", element:<Home/>},
    {path: "/produtos", element:<Produtos/>},
    {path: "/editar-produtos/:id", element:<EditarProdutos/>},
  ]}]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
>>>>>>> origin/feature/boiler-plate-pf0670
