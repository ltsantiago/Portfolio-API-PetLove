const express = require('express');
const petController = require('../controllers/pet.controller');
const { validatePetBody } = require('../middlewares/validatePet.middleware');

const router = express.Router();

router.post('/', validatePetBody, petController.create);
router.get('/', petController.list);
router.get('/:id', petController.getById);
router.put('/:id', validatePetBody, petController.update);
router.delete('/:id', petController.remove);

module.exports = router;
