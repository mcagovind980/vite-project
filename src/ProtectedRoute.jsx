function ProtedRoute({children})
{
   const user=localStorage.getItem("user");
     if(!user)
    {
        return<Navigate to="/" />
    }
   return children;
}
export default ProtectedRoute;
