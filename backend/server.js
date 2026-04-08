
const express=require("express");
const cors=require('cors');
const app=express();
const port=3014;
const mysql=require('mysql2');
app.use(cors())
app.use(express.json())
//connect database
const db=mysql.createPool(
    {
      host:"127.0.0.1",
      user:'root',
      password:'Akhilesw@r@999',
      database:'taskmanager'
    }
    )
app.get('/users',(req,res)=>{
    let sql='select * from task;';
    db.query(sql,(err,data)=>{
        if(err) res.json({msg:err.msg})
        res.json(data)
    })
})
app.post('/create',(req,res)=>{
    const sql="insert into task(name,email) values(?,?)";
    const values=[req.body.name,req.body.email];
    db.query(sql,values,(err,data)=>{
         if(err) return res.json({msg:err.message});
         res.json({msg:'sucess'})
    })
})
app.delete('/users/:id',(req,res)=>{
    const sql='delete from task where id=?';
    const id=req.params.id;
    db.query(sql,[id],(err,data)=>{
         if(err)return console.log(err)
         res.json({msg:'data deleted sucessfully'})
    })
})
app.put('/users/:id',(req,res)=>{
    const sql='update task set name=?,email=? where id=?';
    const values=[req.body.name,req.body.email,req.params.id]
    db.query(sql,values,(err,data)=>{
         if(err)console.log(err)
         res.json({msg:'data updated sucessfully'})
    })
})
app.get('/users/:id',(req,res)=>{
    const sql='select * from task where id=?';
    db.query(sql,[req.params.id],(err,data)=>{
        if(err)res.json({msg:err.message})
        res.json(data)
    })
})
app.listen(port,()=>{
    console.log(`server is runnig at ${port}`);
})
