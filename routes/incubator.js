const router= require('express').Router({mergeParams:true})
const Controller = require('../controller/controller')

const startUpRouter = require('./startup')

router.get('/incubators/add',Controller.getaddIncubator)
router.post('/incubators/add',Controller.postAddIncubators)
router.get('/incubators/:incubatorId', Controller.incubatorsDetail)
router.use('/incubators/:incubatorId', startUpRouter)

module.exports = router