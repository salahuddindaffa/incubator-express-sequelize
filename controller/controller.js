const {Incubators,StartUps}= require('../models')
const {Op} = require('sequelize')

class Controller{
  static async home(req, res) {
    try {
        const data = await Incubators.findAll()

        res.render('home',{data,page:'The Incubators'})
    

    } catch (error) {
  
        res.send(error.message)
    }
    }
    static async getaddIncubator(req,res){
        try {
            // const data = await Incubators.findAll()
            res.render('addIncubator',{page:'Add New Incubators'})
        } catch (error) {
            
        }
    }
    static async postAddIncubators(req,res){
        try {
            const {name,location,level} = req.body
            
            await Incubators.create({
                name,location,level
            })
            res.redirect('/')
        } catch (error) {
            
            res.send(error)
            
        }
    }
    static async incubatorsDetail(req,res){
        try {
            const {incubatorId} = req.params
            let data = await Incubators.findAll({
                where :{
                    id : incubatorId
                },include:[StartUps]
            })
            
            res.render('incubatorDetail',{data, page:'Incubators Detail'})
        } catch (error) {
       


            res.send(error.message)


            
        }
    }
    static async getAddStartUp(req,res){
        try {
  
            const{incubatorId} = req.params
          
            let data = await Incubators.findByPk(incubatorId)
            res.render('addStartup',{data})
        } catch (error) {
      
            res.send(error.message)
        }
    }
    static async postAddStartUp(req,res){
        try {
            const{incubatorId} = req.params
           
            const{name,founderName,dateFound,educationOfFounder,roleOfFounder,valuation,IncubatorId = Number(incubatorId)}= req.body
            let data2 = req.body
            let data = await StartUps.create({...req.body,IncubatorId:+incubatorId})
            res.redirect(`/incubators/${incubatorId}`)
        } catch (error) {
            res.send(error.message)
            
        }
    }
    static async showStartUp(req,res){
        try {

            const { role } = req.query

            const startups = await StartUps.getStartups(role)

            res.render('startup', { startups })

        } catch(err){
            res.send(err)
        }
     }
     static async deleteStartup(req,res){
        try {

            const { startUpId,incubatorId } = req.params

            await StartUps.destroy({
            where: {id: startUpId }
            })

            res.redirect(`/incubators/${incubatorId}`)

        } catch(err){
            res.send(err)
        }
     }
     static async getEditForm(req,res){
        try{

            const { startUpId } = req.params

            const startup = await StartUps.findByPk(startUpId)

            res.render('edit',{ startup })

        }catch(err){
            res.send(err)
        }
    }
    static async postEdit(req,res){
        try{

            const { startUpId, incubatorId } = req.params

            await StartUps.update(req.body,{
                where:{
                    id: startUpId
                }
            })

            res.redirect(`/incubators/${incubatorId}`)

        }catch(err){
            res.send(err)
        }
    }
   
}

module.exports = Controller