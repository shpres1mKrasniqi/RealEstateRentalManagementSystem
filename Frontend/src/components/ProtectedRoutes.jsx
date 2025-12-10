import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { authFetch } from "../api/authFetch";


function ProtectedRoutes({children}){
    const[isAuth, setIsAuth] = useState(null);

    useEffect( ()=>{
        const checkAuth = async () => {
            try{

                const res = await authFetch("/auth/check", {method:"GET"});
                
                if(res.status===200){
                    setIsAuth(true);
                }
                else{
                    setIsAuth(false);
                }
            }
            catch(error){
                setIsAuth(false);
            }
        };

        checkAuth();
    }, []);

    if(isAuth ===null){
       return <div className="text-center mt-10">Loading...</div>;
    }

    if(isAuth===false){
       return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoutes;