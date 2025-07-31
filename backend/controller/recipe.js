const Recipes = require("../model/recipe")

const getRecipes=async(req,res)=>{
    // res.json({message:"Hello"})
    const recipes = await Recipes.find()
    return res.json(recipes)
}

const getRecipe=async(req,res)=>{
    // res.json({message:"Hello"})
    const recipe = await Recipes.findById(req.params.id);
    res.json(recipe)
}

const editRecipe = async(req,res)=>{
    // res.json({message:"Hello"})
    const{title,ingredients,instructions,time}=req.body
    const recipe = await Recipes.findById(req.params.id);
    try {
        if(recipe){
            await Recipes.findByIdAndUpdate(req.params.id, req.body,{new:true})
            res.json({title,ingredients,instructions,time})
        }
    } catch (err) {
        return res.status(404).json({message:"Recipe You are try to edit is not available"});
    }
    
}

const addRecipe=async(req,res)=>{
    // res.json({message:"Hello"})
    const{title,ingredients,instructions,time}=req.body

    if(!title || !ingredients || !instructions)
    {
        res.json({message:"required fields can't empty"})
    }
    const newrecipe = await Recipes.create({
        title,ingredients,instructions,time
    })
    return res.json(newrecipe)
}

const deleteRecipe=(req,res)=>{
    res.json({message:"Hello"})
}

module.exports ={getRecipes,getRecipe,editRecipe,addRecipe,deleteRecipe}