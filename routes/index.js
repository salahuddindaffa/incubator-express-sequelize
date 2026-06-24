const  router = require('express').Router()
const Controller = require('../controller/controller')
const incubatorRouter = require('./incubator')

router.get('/',Controller.home)
router.use('/',incubatorRouter)
// router.use('/',incubatorRouter)





module.exports = router


module.exports = router