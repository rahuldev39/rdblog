import { useSelector } from 'react-redux'
import { Navigate } from 'react-router';

function ProtectedRoute({children}) {
  const { status : authStatus ,loading} = useSelector(state => state.auth);

  if (loading) {
    return (
      <div>
        Loading...
      </div>
    );
  }
  
  return authStatus ? children : <Navigate to="/login" replace />
}

export default ProtectedRoute
