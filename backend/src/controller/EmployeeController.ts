import { Response, Request } from "express";
import Employee from "../models/Employee";
import { encryptData, decryptData } from "../service/encryptionService";
import { verifyencryptKey } from "../service/keyService";
export const CreateEmployee = async (req: Request, res: Response) => {
    try {
        const { name, email, phone, salary } = req.body;
        if (!name || !email || !phone || !salary) {
            return res.status(400).json({
                success: false,
                message: "All field are required"
            })
        }
        const encryptedsalary = encryptData(String(salary));
        const employee = await Employee.create({
            name,
            email,
            mobile: phone,
            salary: encryptedsalary
        });
        return res.status(200).json({
            sucess: true,
            message: "Employee Create Successfully"
        })

    } catch (error) {
        return res.status(500).json({
            sucess: false,
            message: error.message
        })
    }
}

// for encreyptedkey method 
export const getEmployee = async (req: Request, res: Response) => {
    try {
        const clientkey = req.headers["key"];
        const serverkey = process.env.ENCRYPTION_KEY;
        const employee = await Employee.findAll({
            order: [
                ["id", "ASC"]
            ]
        })
        if (!employee || employee.length === 0) {
            return res.status(400).json({
                success: true,
                message: "Record not found"
            })
        }
        const result = employee.map((employee) => {
            const data: any = {
                id: employee.id,
                name: employee.name,
                phone: employee.mobile,
                email: employee.email
            }
            if (clientkey && clientkey === serverkey) {
                data.salary = decryptData(employee.salary);
            }
            else {
                data.salary = employee.salary;
            }
            return data;
        });

        if (clientkey !== serverkey) {
            return res.status(400).json({
                success: false,
                message: "key not match",
                data: result
            })
        }
        return res.status(200).json({

            success: true,

            message:
                "Key matched",

            data: result
        });
    } catch (error) {
        return res.status(200).json({

            success: true,

            message:
                "Key matched",

            data: error.message
        })
    }
}

// for encrypted apk key method 

export const getemployee = async (
    req: Request,
    res: Response
) => {

    try {

        const clientkey =
            req.headers["key"] as string;

        const serverkey =
            process.env.ENCRYPTED_API_KEY as string;


        const employee =
            await Employee.findAll({
                order: [
                    ["id", "desc"]
                ]
            });


        const clientdecryptkey =
            decryptData(clientkey);

        const serverdecryptkey =
            decryptData(serverkey);


        if (
            !employee ||
            employee.length === 0
        ) {

            return res.status(400).json({

                success: true,

                message:
                    "Record not found"

            });

        }
        const result =
            employee.map((employee) => {

                const data: any = {

                    id: employee.id,

                    name: employee.name,

                    phone: employee.mobile,

                    email: employee.email

                };


                if (
                    clientdecryptkey &&
                    clientdecryptkey === serverdecryptkey
                ) {

                    data.salary =
                        decryptData(
                            employee.salary
                        );

                } else {

                    data.salary =
                        employee.salary;
                }
                return data;

            });
        if (
            clientdecryptkey !== serverdecryptkey
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "key not match",

                data: result

            });
        }
        return res.status(200).json({

            success: true,

            message:
                "Key matched",

            data: result

        });


    } catch (error: any) {

        return res.status(500).json({

            success: false,

            message:
                error.message

        });
    }
};

export const verify = async (
  req: Request,
  res: Response
) => {

  try {

    const frontendEncryptedKey =
      req.headers["key"] as string;

    if (!frontendEncryptedKey) {
      return res.status(401).json({
        success: false,
        message:
          "Key required"
      });
    }
    const matched =
      verifyencryptKey(
        frontendEncryptedKey
      );


    if (!matched) {

      return res.status(401).json({

        success: false,

        message:
          "Key not match"
 
      });
    }
    return res.status(200).json({

      success: true,

      message:
        "Key matched"
    });
  } catch (error: any) {

    console.error(error);

    return res.status(500).json({

      success: false,

      message:
        error.message

    });
  }
};