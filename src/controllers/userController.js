// const User = require("../models/User");
const pool = require("../config/database");
const bcrypt  = require("bcrypt");


const createUser = async (req, res) => {
    try{
        const {name, email, age, password} = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);
        // const user = await User.create({
        //     name,
        //     email,
        //     age,
        //     password: hashedPassword,
        // });

        const result = await pool.query(
    `INSERT INTO "Users"
    (name, email, age, password, "createdAt", "updatedAt")
    VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    RETURNING id, name, email, age`,
    [name, email, age, hashedPassword]
);

        // res.status(201).json({
        //     message: "User created succesfully",
        //     user,
        // });

        res.status(201).json({
    message: "User created successfully",
    user: result.rows[0],
});
    } catch(error){
        console.log("create error",error);
        res.status(500).json({
            message: "Failed to create user",
            error: error.message
        })
    }
};

const getUsers = async(req, res) =>{
    try{
        // const users = await User.findAll();
               const result = await pool.query(
            `SELECT id, name, email, age, "createdAt", "updatedAt"
             FROM "Users"
             ORDER BY id`
        );

        // res.status(200).json(users);

        res.status(200).json(result.rows);
    }catch(error){
        res.status(500).json({
            message:error.message,
        })
    }
};

const getUserById = async (req, res) =>{
    try{
        // const user = await User.findByPk(req.params.id);
        const result = await pool.query(
    `SELECT id, name, email, age, "createdAt", "updatedAt"
     FROM "Users"
     WHERE id = $1`,
    [req.params.id]
);

        // if(!user){
        if(result.rows.length === 0){
            return res.status(404).json({
                message:"User Not Found",
            });
        }

        // res.status(200).json(user);
        res.status(200).json(result.rows[0]);
    }catch(error){
        res.status(500).json({
            message:error.message,
        })
    };
}


    const updateUser = async (req, res) =>{
        try{
            const{name, email, age} = req.body;
            // const user = await User.findByPk(req.params.id);

            // if(!user) {
            //     return res.status(404).json({
            //         message: "User Not Found",
            //     });
            // }
            // await user.update({
            //     name,
            //     email,
            //     age,
            // });
            const result = await pool.query(
    `UPDATE "Users"
     SET name = $1,
         email = $2,
         age = $3,
         "updatedAt" = CURRENT_TIMESTAMP
     WHERE id = $4
     RETURNING id, name, email, age, "createdAt", "updatedAt"`,
    [name, email, age, req.params.id]
);
if (result.rows.length === 0) {
    return res.status(404).json({
        message: "User Not Found",
    });
}

            // res.status(200).json({
            //     message: "User updated succesfully",
            //     user,
            // });
            res.status(200).json({
    message: "User updated successfully",
    user: result.rows[0],
});
        }catch(error) {
            res.status(500).json({
                message:error.message,
            });
        }
    };

    const deleteUser = async(req, res) =>{
        try{
            // const user = await
            // User.findByPk(req.params.id);

            // if(!user){
            //     return res.status(404).json({
            //         message: "User Not Fopund,"
            //     });
            // }

            // await user.destroy();
            const result = await pool.query(
    `DELETE FROM "Users"
     WHERE id = $1
     RETURNING id`,
    [req.params.id]
);
if (result.rows.length === 0) {
    return res.status(404).json({
        message: "User Not Found",
    });
}

            res.status(200).json({
                message:"User deleted Successfully",
            });
        }catch(error){
            res.status(500).json({
                message:error.message
            });
        }
    };

//     const getProfile = async (req, res) =>{
//         try{
//             // const user = await User.findByPk(req.user.id);
//             const result = await pool.query(
//     `SELECT id, name, email, age
//      FROM "Users"
//      WHERE id = $1`,
//     [req.user.id]
// );
//         // if(!user){
//         if (result.rows.length === 0)
//             return res.status(404).json({
//                 message: "USer not found"
//             });
//         }
//         // res.status(200).json({
//         res.status(200).json(result.rows[0]);
//             id: user.id,
//             name: user.name,
//             email: user.email
//         });
//         } catch(error){
//             console.log(error);

//             res.status(500).json({
//                 message:"Internal server error"
//             });
//         }
//     };

const getProfile = async (req, res) => {
    try {

        // Sequelize
        // const user = await User.findByPk(req.user.id);

        // if(!user){
        //     return res.status(404).json({
        //         message: "User not found"
        //     });
        // }

        // SQL Query
        const result = await pool.query(
            `SELECT id, name, email, age
             FROM "Users"
             WHERE id = $1`,
            [req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(result.rows[0]);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    getProfile,
};
