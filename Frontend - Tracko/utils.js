import {toast} from 'react-toastify';
import {jwtDecode} from 'jwt-decode';

export const handleSuccess = (msg) =>{
    toast.success(msg, {
        position : 'top-right'
    })
}

export const handleError = (msg) =>{
    toast.error(msg, {
        position : 'top-right'
    })
}

export const getUserIdFromToken = () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) return null;

    const decoded = jwtDecode(token);
    return decoded.id || null;
  } catch (error) {
    return null;
  }
};