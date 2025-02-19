// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// const withAuth = (WrappedComponent: React.FC) => {
//   return (props: any) => {
//     const router = useRouter();
//     const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

//     useEffect(() => {
//       const token = localStorage.getItem("token");

//       if (!token) {
//         router.replace("/");
//       } else {
//         setIsAuthenticated(true);
//       }
//     }, [router]);

//     if (isAuthenticated === null) return <p>Loading...</p>; // Prevent flickering

//     return isAuthenticated ? <WrappedComponent {...props} /> : null;
//   };
// };

// export default withAuth;


"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const withAuth = <P extends object>(WrappedComponent: React.FC<P>) => {
  const AuthComponent: React.FC<P> = (props) => {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

    useEffect(() => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.replace("/");
      } else {
        setIsAuthenticated(true);
      }
    }, [router]);

    if (isAuthenticated === null) return <p>Loading...</p>; // Prevent flickering

    return isAuthenticated ? <WrappedComponent {...props} /> : null;
  };

  // ✅ Set display name
  AuthComponent.displayName = `WithAuth(${WrappedComponent.displayName || "Component"})`;

  return AuthComponent;
};

export default withAuth;
