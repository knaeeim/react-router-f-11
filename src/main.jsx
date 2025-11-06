import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './Components/Home.jsx'
import RootLayout from './Components/RootLayout.jsx'
import Products from './Components/Products.jsx'


const router = createBrowserRouter([
  {
    path : '/', 
    Component : RootLayout, 
    children : [
      {
        index : true,
        element : <Home></Home>
      },
      {
        path : '/about', 
        element : <div>
          <h1>Hello From About Page</h1>
        </div>
      }, 
      {
        path : "/products", 
        element : <Products></Products>,
        loader : () => fetch('doctors.json')
      }
    ]
  },

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}>

    </RouterProvider>
  </StrictMode>,
)
