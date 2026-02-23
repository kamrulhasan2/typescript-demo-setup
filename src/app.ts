import express, {Request,Response} from 'express';
import { globalErrorHandler } from './utils';
import { applyMiddleware } from './middleware';

//create express app
const app = express();

//setup middleware
app.use(express.json())
app.use(express.text());
app.use(express.urlencoded({ extended: false }));

//call default all middleware
applyMiddleware(app);

app.get('/health',(_req: Request,res: Response)=>{
    res.status(200).json({
        code: 200,
        success: true,
        message: 'ok'
    });
});

app.post('/api/v1/articles',(req,res)=>{
    res.status(201).json({
        message: 'okk'
    })
})


app.use(globalErrorHandler)

export default app;