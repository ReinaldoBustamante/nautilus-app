import type { ReactNode } from 'react'
import { Navigate } from 'react-router'
import { useStore } from './app.store';


interface Props {
    children: ReactNode;
    allowedRole: 'ADMIN' | 'DOCTOR'; 
}
const PrivateRoutes = ({ children, allowedRole }: Props) => {
    const isAuthenticated = useStore((state) => state.isAuthenticated);
    const user = useStore((state) => state.user);
    if (!isAuthenticated) return <Navigate to="/login" />
    if (user?.role !== allowedRole) {
        return <Navigate to={user?.role === 'DOCTOR' ? '/dashboard' : '/admin'} />
    }
    return children
}

export default PrivateRoutes