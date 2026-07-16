import { createBrowserRouter, Navigate } from 'react-router-dom';

const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/splash" replace /> },
  { path: '/splash', element: <div>Splash</div> },
  { path: '/onboarding-intro', element: <div>Onboarding Intro</div> },
  { path: '/login', element: <div>Login</div> },
  // Protected routes — filled in by feature modules.
  { path: '/onboarding', element: <div>Onboarding</div> },
  { path: '/your-plan', element: <div>Your Plan</div> },
  { path: '/home', element: <div>Dashboard</div> },
  { path: '/home/recipe/:slug', element: <div>Recipe Detail</div> },
  { path: '/home/tomorrow', element: <div>Tomorrow Preview</div> },
  { path: '/home/notifications', element: <div>Notifications</div> },
  { path: '/recipes', element: <div>Week</div> },
  { path: '/chat', element: <div>Chat</div> },
  { path: '/chat/recipe/:slug', element: <div>Recipe from Chat</div> },
  { path: '/profile', element: <div>Profile</div> },
  { path: '/profile/edit', element: <div>Edit Profile</div> },
  { path: '/profile/report', element: <div>Monthly Report</div> },
  { path: '/profile/notifications', element: <div>Notification Settings</div> },
  { path: '*', element: <Navigate to="/home" replace /> },
]);

export default router;
