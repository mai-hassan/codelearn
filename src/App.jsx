import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Layout from './layouts/Layout'
import Home from './pages/Home'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import Search from './pages/Search'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
function App() {
  const router = createBrowserRouter([
   {
    path : "/",
    element : <Layout />,
    errorElement : <NotFound />,
    children :[
      {
        index : true,
        element : <Home />
      },
      {
        path : "/courses",
        element : <Courses/>
      },
      {
        path : "/courses/:id",
        element : <CourseDetails />
      },
      {
        path : "/search",
        element : <Search />
      },
      {
        path : "/contact",
        element : <Contact />
      }

    ]
   }
  ]
  )
  return (
  <RouterProvider router={router} />

  )
}

export default App
