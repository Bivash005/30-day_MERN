
import Home from './pages/Home'
import Products from './pages/Products'
import Login from './pages/Login'
import Contact from './pages/Contact'
import About from './pages/About'
import Navbar from './component/Navbar'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'

function RootLayout() {
  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  )
}

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: 'products',
          element: <Products />
        },
        {
          path: 'login',
          element: <Login />
        },
        {
          path: 'contact',
          element: <Contact />
        },
        {
          path: 'about',
          element: <About />
        }
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App