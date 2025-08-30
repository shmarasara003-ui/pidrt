import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <h1 className="text-4xl font-light mb-4 text-black">404</h1>
        <p className="text-lg text-gray-500 mb-4">Page not found</p>
        <a href="/" className="text-black hover:text-gray-600 underline">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
