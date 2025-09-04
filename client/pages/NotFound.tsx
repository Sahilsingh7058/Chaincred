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
    <section className="container mx-auto py-24">
      <div className="text-center">
        <h1 className="text-5xl font-extrabold mb-4">404</h1>
        <p className="text-lg text-muted-foreground mb-6">Oops! Page not found.</p>
        <a href="/" className="underline text-primary hover:no-underline">
          Return to Home
        </a>
      </div>
    </section>
  );
};

export default NotFound;
