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

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import { selectIsAuthenticated } from "@/store/modules/auth/selectors";
import { BounceLoader } from "react-spinners";

const withAuth = <P extends object>(WrappedComponent: React.FC<P>) => {
  const AuthComponent: React.FC<P> = (props) => {
    const router = useRouter();
    const isAuthenticated = useAppSelector(selectIsAuthenticated);

    useEffect(() => {
      if (!isAuthenticated) {
        router.replace("/");
      }
    }, [isAuthenticated, router]);

    if (!isAuthenticated) {
      return (
        <div className="flex justify-center items-center h-screen">
          <BounceLoader size={60} color="#4f46e5" />
        </div>
      );
    }

    return <WrappedComponent {...props} />;
  };

  AuthComponent.displayName = `WithAuth(${WrappedComponent.displayName || "Component"})`;

  return AuthComponent;
};

export default withAuth;
