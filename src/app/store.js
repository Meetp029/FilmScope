import {configureStore} from '@reduxjs/toolkit'
import  moviesreducer from '../features/moviesSlice'
import authreducer from '../features/authSlice'

 export const store=configureStore({
    reducer:{
        movies:moviesreducer,
        auth:authreducer
    }
})