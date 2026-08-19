import {
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from "sequelize";

import sequelize from "../config/database";

class SecureData extends Model<
  InferAttributes<SecureData>,
  InferCreationAttributes<SecureData>
> {
  declare id: number;
  declare name: string;
  declare type: string;
  declare createdAt: Date;
  declare updatedAt: Date;
}

SecureData.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

   
    type: {
      type: DataTypes.STRING,
      defaultValue: true,
    },

    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "user-data",
    timestamps: true,
  }
);

export default SecureData;