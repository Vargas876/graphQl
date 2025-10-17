import data from '../util/dishes.mjs';

function getAll() {
  return data;
}

function getById(args) {
  const { id } = args;
  return data.find(dish => dish.id === id);
}

function findCalories(args) {
  const { calories } = args;
  return data.filter(dish => dish.calories <= calories);
}

const resolver = {
  getAll,
  getById,
  findCalories
};

export default resolver; 
