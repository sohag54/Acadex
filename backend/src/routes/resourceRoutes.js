const express = require('express');
const router = express.Router();
const { getResources, createResource, deleteResource, updateResource } = require('../controllers/resourceController');
const { verifyFirebaseToken, requireAdmin } = require('../middleware/auth');

router.get('/', verifyFirebaseToken, getResources);
router.post('/', verifyFirebaseToken, requireAdmin, createResource);
router.delete('/:id', verifyFirebaseToken, requireAdmin, deleteResource);
router.put('/:id', verifyFirebaseToken, requireAdmin, updateResource);

module.exports = router;
