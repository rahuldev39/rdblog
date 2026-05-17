import { useEffect } from 'react'
import authServices from '../appwrite/auth'
import { useDispatch} from 'react-redux'
import { login, logout, setLoading } from '../features/auth/slices/authSlice'


function AuthProvider({children}) {
        const dispatch = useDispatch()       
        
        useEffect(()=>{
                const checkUser = async()=>{
               
                dispatch(setLoading(true))
                    
                try{
                    const user = await authServices.getCurrentUser()
                    
                    if(user){
                        dispatch(login({ userData: user }))
                        console.log('hiiii'); 
                    }   
                    else{
                        dispatch(logout())
                    }
                }catch{
                    dispatch(logout())
                }finally{
                    dispatch(setLoading(false))
                }
            }
            checkUser();
        },[dispatch])

    
  return children
  
}

export default AuthProvider
