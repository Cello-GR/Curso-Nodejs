const mongoose = require("mongoose");

const connectToDatabase = async() =>{
    try{
    await mongoose.connect(
        `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cursonodejs.6qyrrly.mongodb.net/database?appName=CursoNodeJs`)
    
    console.log("Conexão com o banco de dados efetuada com sucesso");
    }
    catch(error){
        console.log('Ocorreu um erro ao se conectar com o banco de dados:n ', error);
    }
};

module.exports = connectToDatabase;