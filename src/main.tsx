import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Layout';
import Home from './Home';
import About from './About';
import Courses from './Courses';
import CourseDetail from './CourseDetail';
import CourseError from './CourseError';
import NotFound from './NotFound';
import { getCourseById } from './data';

//маршрутизация приложения
//маршруты обьявлены как массив

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />, //базовый макет
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'courses',
        element: <Courses />,
      },
      {
        path: 'courses/:id',
        element: <CourseDetail />,
        errorElement: <CourseError />,
        loader: async ({ params }) => {
          const course = getCourseById(Number(params.id));
          if (!course) {
            throw new Response('Course not found', { status: 404 });
          }
          return { course };
        },
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* передаем созданный роутер в провайдер */}
    <RouterProvider router={router} />
  </React.StrictMode>
);