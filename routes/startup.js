const router = require('express').Router({mergeParams:true})
const Controller = require('../controller/controller')

router.get('/startUp',Controller.showStartUp)
router.get('/startUp/add',Controller.getAddStartUp)
router.post('/startUp/add',Controller.postAddStartUp)
router.get('/startUp/:startUpId/edit',Controller.getEditForm)
router.post('/startUp/:startUpId/edit',Controller.postEdit)
router.get('/startUp/:startUpId/delete',Controller.deleteStartup)


module.exports = router