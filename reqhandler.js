import userSchema from './model/usermodel.js'
import bcrypt from 'bcrypt'
import pkg from 'jsonwebtoken'
import dataSchema from './model/productmodel.js'

const {sign} = pkg

export async function Register(req,res) {
    const {name,email,password}=req.body
    if(!(name&&email&&password)){
        res.status(500).send({msg:"invalid input"})
    }else{
       bcrypt.hash(password,10).then((hpwd)=>{
        userSchema.create({name,email,password:hpwd}).then(()=>{
            res.status(200).send({msg:"success"})
        })
       }).catch((err)=>{
         res.status(500).send({msg:err})
       })
    }
    }


    export async function login(req,res){
       const {email,password} = req.body
       if (!(email&&password))
        return res.status(500).send({msg:"invalid input"})

       const user = await userSchema.findOne({email})
       if (!user)
        return res.status(500).send({msg:"user does not exist"})
      const success = await bcrypt.compare(password,user.password)
      if (success!==true)
        return res.status(500).send({msg:"incorrect password"})
      const token = await sign ({UserID:user._id},process.env.JWT_KEY,{expiresIn:"24h"})
      res.status(200).send({token})
    }

    export async function addData(req,res){
       const {title,price,image} = req.body
       const userid = req.user.UserID
       if(!(title&&price&&image)){
        return res.status(500).send({msg:"invalid input"})
       }else{
        await dataSchema.create({title,price,image,userid}).then(()=>{
            res.status(200).send({msg:"Product added"})
        }).catch((err)=>{
          res.status(500).send({msg:"error"})
        })
       }
    }

    export async function getData(req,res){
      const data =await dataSchema.find()
      res.status(200).send(data)
    }

    export async function singleProduct(req,res){
      const {id} = req.params
      const userid = req.user.UserID
      await dataSchema.findOne({_id:id,userid}).then((data)=>{
        res.status(200).send(data)
      }).catch((err)=>{
        res.status(500).send({error:err})
      })
    }

    export async function updateProduct(req,res){
      const {id} = req.params
      const userid = req.user.UserID
       const {title,price,image} = req.body
       if(!(title&&price&&image)){
        return res.status(500).send({msg:"invalid input"})
       }else{
      await dataSchema.updateOne({_id:id,userid},{$set:{title,price,image}}).then((data)=>{
        res.status(200).send(data)
      }).catch((err)=>{
        res.status(500).send({error:err})
      })
    }
  }

  export async function delProduct(req,res){
    const {id} = req.params
    const userid = req.user.UserID
    await dataSchema.deleteOne({_id:id,userid}).then((data)=>{
        res.status(200).send(data)
      }).catch((err)=>{
        res.status(500).send({error:err})
      })
  }