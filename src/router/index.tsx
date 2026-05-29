import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';

const HomePage = lazy(() => import('../pages/home/HomePage'));
const BooksPage = lazy(() => import('../pages/BooksPage'));
const BookDetailPage = lazy(() => import('../pages/BookDetailPage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const NewsPage = lazy(() => import('../pages/NewsPage'));
const NewsDetailPage = lazy(() => import('../pages/NewsDetailPage'));
const LinksPage = lazy(() => import('../pages/LinksPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[40vh]">
    <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-800 rounded-full animate-spin" />
  </div>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Suspense fallback={<PageLoader />}><HomePage /></Suspense>,
      },
      {
        path: 'books',
        element: <Suspense fallback={<PageLoader />}><BooksPage /></Suspense>,
      },
      {
        path: 'books/:id',
        element: <Suspense fallback={<PageLoader />}><BookDetailPage /></Suspense>,
      },
      {
        path: 'about',
        element: <Suspense fallback={<PageLoader />}><AboutPage /></Suspense>,
      },
      {
        path: 'news',
        element: <Suspense fallback={<PageLoader />}><NewsPage /></Suspense>,
      },
      {
        path: 'news/:id',
        element: <Suspense fallback={<PageLoader />}><NewsDetailPage /></Suspense>,
      },
      {
        path: 'links',
        element: <Suspense fallback={<PageLoader />}><LinksPage /></Suspense>,
      },
      {
        path: 'contact',
        element: <Suspense fallback={<PageLoader />}><ContactPage /></Suspense>,
      },
      {
        path: '*',
        element: <Suspense fallback={<PageLoader />}><NotFoundPage /></Suspense>,
      },
    ],
  },
]);

export const AppRouter: React.FC = () => <RouterProvider router={router} />;
