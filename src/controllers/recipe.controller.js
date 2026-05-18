import recipeService from '../services/recipe.service.js';

/**
 * GET /recipes
 * Retrieves all recipes. Accepts an optional ?category= query parameter.
 */
const getAllRecipes = async (req, res, next) => {
  try {
    const { category } = req.query;
    const recipes = await recipeService.getAllRecipes(category);
    res.status(200).json({ success: true, count: recipes.length, data: recipes });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /recipes/:id
 * Retrieves a single recipe by ID.
 */
const getRecipeById = async (req, res, next) => {
  try {
    const recipe = await recipeService.getRecipeById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found' });
    }

    res.status(200).json({ success: true, data: recipe });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /recipes
 * Creates a new recipe.
 */
const createRecipe = async (req, res, next) => {
  try {
    const newRecipe = await recipeService.createRecipe(req.body);
    res.status(201).json({ success: true, data: newRecipe });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /recipes/:id
 * Updates specific fields of an existing recipe.
 */
const updateRecipe = async (req, res, next) => {
  try {
    const updatedRecipe = await recipeService.updateRecipe(req.params.id, req.body);

    if (!updatedRecipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found' });
    }

    res.status(200).json({ success: true, data: updatedRecipe });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /recipes/:id
 * Removes a recipe from the collection.
 */
const deleteRecipe = async (req, res, next) => {
  try {
    const deletedRecipe = await recipeService.deleteRecipe(req.params.id);

    if (!deletedRecipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found' });
    }

    res.status(200).json({ success: true, message: 'Recipe deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export default {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};
