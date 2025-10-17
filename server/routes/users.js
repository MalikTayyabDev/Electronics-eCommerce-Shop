const express = require('express');

const router = express.Router();

const {
    getUser,
    createUser,
    updateUser,
    deleteUser,
    getAllUsers, 
    getUserByEmail,
    login
  } = require('../controllers/users');

const authMiddleware = require('../middleware/auth');

  router.route('/')
  .get(getAllUsers)
  .post(createUser);

  router.post('/login', login);

  router.route('/:id')
  .get(getUser)
  .put(authMiddleware, updateUser) 
  .delete(authMiddleware, deleteUser);

  router.route('/email/:email')
  .get(getUserByEmail);


  module.exports = router;