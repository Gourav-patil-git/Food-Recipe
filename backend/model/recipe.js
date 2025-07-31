const mongoose = require("mongoose");

const recipeSchema = mongoose.Schema({title:{
    type:String,
    required:true
},
ingredients:{
    type:String,
    required:true
},
instructions:{
    type:String,
    required:true
},
coverimage:{
    type:String,
    
}
},{timestamp:true})

module.exports = mongoose.model("Recipes",recipeSchema)