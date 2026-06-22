'use strict';
const {
  Model
} = require('sequelize');
const {rupiah} = require('../helper/helper')


module.exports = (sequelize, DataTypes) => {
  class Incubators extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Incubators.hasMany(models.StartUps,{foreignKey:'IncubatorId'})
    }
    get totalValuation(){
      let totalVal = this.StartUps.reduce(
  (accumulator, currentValue) => accumulator + currentValue.valuation,
  0,
);     return totalVal === 0 ? '-': rupiah(totalVal)
    
      
    }
  }
  Incubators.init({
    name: DataTypes.STRING,
    code: DataTypes.STRING,
    location: DataTypes.STRING,
    level: DataTypes.STRING
  }, {
    hooks:{
      beforeCreate(instance,option){
        let result =
        instance.level === 'International'
        ?'1992-A'
        :instance.level === 'National'
        ?'1994-B'
        :'1996-C'

        instance.code = `${result}-${new Date().getTime()}`
      }
    },
    sequelize,
    modelName: 'Incubators',
  });
  return Incubators;
};