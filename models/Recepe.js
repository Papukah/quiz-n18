const mongoose = require('mongoose');

const ingredientsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    amount:{
        type: String,
    },
    unit:{
        type: String,
    },
})

const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
    },
    ingredients:[ingredientsSchema],
    steps:[String],
    cookingTime: Number,
    servings:{
        type: Number,
        default: 4,
    },
    difficulty:{
        type: string,
        enum: ["easy","medium","hard"],
    },
    isVegetarian:{
        type: Boolean,
        default: false,
    },
    rating:{
        type: Number,
        min: 1,
        max: 5,
    }

}, {
    timestamps: true
});



const recipe = mongoose.model('recipe', recipeSchema);
module.exports = mongoose.model('User', recipeSchema);