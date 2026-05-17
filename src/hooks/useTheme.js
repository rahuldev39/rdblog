import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { toggleTheme } from "../features/ui/uiSlice"

export const useTheme = ()=>{
    const dispatch = useDispatch()
    const {darkMode} = useSelector(state => state.ui)

    useEffect(()=>{
        document.documentElement.classList.toggle('dark', darkMode)
        localStorage.setItem('theme', darkMode ? "dark" : 'light')
    },[darkMode])

    const handleTheme = ()=> dispatch(toggleTheme())
    
    return {
        darkMode,
        handleTheme
    }

}