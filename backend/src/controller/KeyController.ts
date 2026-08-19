import {
  Request,
  Response,
} from "express";

import {
  createKey,
  verifyKey,
} from "../service/keyService";


/*
|--------------------------------------------------------------------------
| Create Key
|--------------------------------------------------------------------------
*/

export const create = async (
  req: Request,
  res: Response
) => {

  try {

    const { text } =
      req.body;


    if (!text) {

      return res.status(400).json({
        success: false,
        message: "Text is required",
      });

    }


    await createKey(text);


    return res.status(201).json({

      success: true,

      message:
        "Text stored and key generated",

    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }
};


/*
|--------------------------------------------------------------------------
| Verify
|--------------------------------------------------------------------------
*/

export const verify = (
  req: Request,
  res: Response
) => {

  try {

    const { text } =
      req.body;


    if (!text) {

      return res.status(400).json({

        success: false,

        message:
          "Text is required",

      });

    }


    const matched =
      verifyKey(text);


    if (!matched) {

      return res.status(401).json({

        success: false,

        message:
          "Invalid key",

      });

    }


    return res.status(200).json({

      success: true,

      message:
        "Key matched successfully",

    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({

      success: false,

      message:
        "Verification failed",

    });

  }
};