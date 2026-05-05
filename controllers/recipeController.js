const Recipe = require('./models/Recipe')

const createRecipe = async (req, res) => {
    try {
        const newRecipe = await Recipe.create(req.body);
        res.status(201).json(newRecipe);
    } catch (error) {
        res.status(400).json(
            {message: error.message},
        )
    }
}

const getAllRecipes = async (req, res) => {
    try {
        const { difficulty, isVegetarian, category, sort, order, page } = req.query;
        const filter = {}

        if (difficulty) {
            filter.difficulty = difficulty;
        }

        if (isVegetarian) {
            filter.isVegetarian = !!isVegetarian;
        }

        if (category) {
            filter.category = category;
        }


        const allRecipes = await Category.find().sort({age: order === 'asc' ? 1 : -1});
        res.status(200).json(allCategories)
    } catch (error) {
        res.status(400).json(
            {message: error.message},
        )
    }
}
