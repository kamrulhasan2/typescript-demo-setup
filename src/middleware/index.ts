import cors from 'cors';
import morgan from 'morgan';

export const applyMiddleware =(app:any) =>{
    app.use(cors());
    app.use(morgan('dev'))
}