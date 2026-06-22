'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class StartUps extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      StartUps.belongsTo(models.Incubators,{foreignKey:'IncubatorId'})
    }

    static async getStartups(role) {

    let option = {

      include: ['Incubator']

    }

    if(role){

      option.where = {

        roleOfFounder: role

      }

    }

    return await StartUps.findAll(option)

  }


  }
  StartUps.init({
    startUpName: {type:DataTypes.STRING,
                  allowNull:false,
                  validate:{
                    notNull:{
                      args:true,
                      msg:"nama startup tidak boleh kosong"
                    },
                    notEmpty:{
                      args:true,
                      msg:"nama startup tidak boleh kosong"
                    }
                  }
    },
    founderName:{type: DataTypes.STRING,
                  allowNull:false,
                  validate:{
                    notNull:{
                      args:true,
                      msg:'nama founder tidak boleh kosong'
                    },
                    notEmpty:{
                      args:true,
                      msg:'nama founder tidak boleh kosong'
                    }
                  }
    },
    dateFound: {type:DataTypes.DATE,
                allowNull:false,
                validate:{
                  notNull:{
                    args:true,
                    msg:'tanggal di dirikan tidak boleh kosong'
                  },
                  notEmpty:{
                    args:true,
                    msg: 'tanggal di dirikan tidak boleh kosong'
                  },minimumAge(value){
                    const dateNow = new Date().getFullYear()
                    const founDate =new Date(value).getFullYear()

                    const age = dateNow - founDate

                    if(age < 5){
                      throw new Error('usia berdiri startup minimal 5 taun')
                    }
                  }
                }
    },
    educationOfFounder:{type: DataTypes.STRING,
                        allowNull:false,
                        validate:{
                          notNull:{
                            args:true,
                            msg:'pendidikan founder tidak boleh kosong'
                          },
                          notEmpty:{
                            args:true,
                            msg:'pendidikan founder tidak boleh kosong'
                          }
                        }
    },
    roleOfFounder: {type:DataTypes.STRING,
                    allowNull:false,
                    validate:{
                      notNull:{
                        args:true,
                        msg:'role founder tidak boleh ksoong'
                      },
                      notEmpty:{
                        args:true,
                        msg:'role founder tidak boleh ksoong'
                      },hustlers() {
                            if (
                              this.roleOfFounder === 'Hustler' &&
                              !['S2', 'S3'].includes(this.educationOfFounder)
                            ) {
                              throw new Error(
                                'Founder dengan role Hustler harus memiliki pendidikan minimal S2'
                              )
                            }
                          }
                    }
    },
    IncubatorId: DataTypes.INTEGER,
    valuation: {type:DataTypes.INTEGER,
                allowNull:false,
                validate:{
                  notNull:{
                    args:true,
                    msg:'valuasi tidak boleh kosong'
                  },
                  isInt:{
                    args:true,
                    msg:'valuasi harus berupa angka'
                  }
                }
    },
    age:{
      type:DataTypes.VIRTUAL,
      get (){
       let age = new Date().getTime() - new Date(this.dateFound).getTime()
       return Math.floor(age/(1000 * 60 * 60 * 24 *365))
      }
    }
   
  }, {
    sequelize,
    modelName: 'StartUps',
  });
  return StartUps;
};