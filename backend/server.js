const express = require("express");
const cors = require("cors");
const app=express();
app.use(express.json()); 
app.use(cors());

const initilizeServer=()=>{
  app.listen(3001, () => {
      console.log("Server Running at http://localhost:3001/");
    });  
}
initilizeServer()

app.post("/",async (request,response)=>{
  const {inputNumber}=request.body
  console.log(inputNumber)
  const sendResponse={
      initialValue:inputNumber,
      timeUsed:0,
      randomValue:null,
  }
  console.log(sendResponse)
  const intervalId=setInterval(()=>{
    const randomNumber=Math.ceil(Math.random()*10)
    if (randomNumber<inputNumber){
      sendResponse.timeUsed+=30
      sendResponse.randomValue=randomNumber
      clearInterval(intervalId)
      response.json(sendResponse)
    }else{
      sendResponse.timeUsed+=30
      sendResponse.randomValue=randomNumber
    }
  },30000)

})