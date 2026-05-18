import Recipe from '../models/recipe.model.js';

/**
 * Retrieve all recipes, with an optional category filter.
 * @param {string|undefined} category
 */
const getAllRecipes = async (category) => {
  const filter = category ? { category } : {};
  return await Recipe.find(filter);
};

/**
 * Retrieve a single recipe by its MongoDB ObjectId.
 * @param {string} id
 */
const getRecipeById = async (id) => {
  return await Recipe.findById(id);
};

/**
 * Create a new recipe document.
 * @param {Object} recipeData
 */
const createRecipe = async (recipeData) => {
  const recipe = new Recipe(recipeData);
  return await recipe.save();
};

/**
 * Partially update a recipe by its id.
 * @param {string} id
 * @param {Object} updates - Only the fields to update
 */
const updateRecipe = async (id, updates) => {
  return await Recipe.findByIdAndUpdate(
    id,
    updates,
    { new: true, runValidators: true } // return updated doc; re-run schema validators
  );
};

/**
 * Delete a recipe by its id.
 * @param {string} id
 */
const deleteRecipe = async (id) => {
  return await Recipe.findByIdAndDelete(id);
};

export default {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};
