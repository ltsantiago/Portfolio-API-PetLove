const petService = require('../services/pet.service');

async function create(req, res, next) {
  try {
    const pet = petService.createPet(req.body);
    res.status(201).json(pet);
  } catch (err) {
    next(err);
  }
}

async function list(_req, res, next) {
  try {
    const pets = petService.listPets();
    res.json(pets);
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const pet = petService.getPetById(req.params.id);
    res.json(pet);
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const pet = petService.updatePet(req.params.id, req.body);
    res.json(pet);
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    const result = petService.deletePet(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  create,
  list,
  getById,
  update,
  remove,
};
