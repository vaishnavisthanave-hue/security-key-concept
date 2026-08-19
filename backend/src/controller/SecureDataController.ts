import {
    Request,
    Response
} from "express";

import SecureData from "../models/SecureData";

import {
    encryptData,
    decryptData
} from "../service/encryptionService";

export const createData = async (
    req: Request,
    res: Response
) => {

    try {

        const { name } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Name is required"
            });
        }

        const encryptedData =
            encryptData(name);

        await SecureData.create({
            name
        });

        return res.status(201).json({
            success: true,
            message: "Data encrypted and stored successfully"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getData = async (
  req: Request,
  res: Response
) => {

  try {

    const clientSecret =
      req.headers["key"];

    const serverSecret =
      process.env.ENCRYPTION_KEY;


    // 1. Secret key missing
    if (!clientSecret) {

      const data =
        await SecureData.findAll({
          order: [["id", "DESC"]]
        });

      const encryptedData =
        data.map((item) => {

          return {
            id: item.id,

            data: encryptData(
              item.name
            )
          };

        });

      return res.status(401).json({
        success: false,
        message: "key required",
        data :encryptedData
       
      });
    }


    // 2. Get original data from DB
    const data =
      await SecureData.findAll({
        order: [["id", "DESC"]]
      });


    if (!data || data.length === 0) {

      return res.status(404).json({
        success: false,
        message: "Data not found"
      });
    }


    // 3. Encrypt original data
    const encryptedData =
      data.map((item) => {

        return {
          id: item.id,

          data: encryptData(
            item.name
          )
        };
      });


    // 4. Secret key mismatch
    if (clientSecret !== serverSecret) {

      return res.status(401).json({
        success: false,
        message: "Key not match",
        data: encryptedData
      });
    }


    // 5. Secret key matched
    // Original data return karo

    return res.status(200).json({
      success: true,
      message: "Key matched",
      data: data
    });


  } catch (error: any) {

    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};