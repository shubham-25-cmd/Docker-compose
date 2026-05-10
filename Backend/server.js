import express from 'express';
import morgan from 'morgan';

const app = express ();

app.use(morgan('dev'));

app.get('/', (req,res)=>{
res.status(200).json({
  message:"Hello world "
})
})

app.get('/api/products',(req,res)=>{
  res.status(200).json({
    products:[
      {
        id:1,
        name:"Product 1",
        price:10.99
       },
       {
        id:2,
        name:"Product 2",
        price:19.99 
      }
    ]
  })
})

app.listen(3000,()=>{
  console.log('server is running on port 3000');
  
})