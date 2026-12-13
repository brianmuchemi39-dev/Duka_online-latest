import pool from "../Db/db.js"

//get all users
export const getAllUsers = async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM users`);

  return res.json(result.rows)
  } catch (error) {
    return res.status(400).json({"error" :`An error occured ${error.message}`})
  }
}

//get user profile
export const getUserProfile = async (req, res) =>{
    // user id
    const { id } = req.params
    const result = await pool.query(`SELECT * FROM users WHERE userid = $1`, [id])
    if (result.rows.length === 0){
        return res.status(404).json({error: "User not found !!"})
    }
    return res.json(result.rows[0])
}
//get user by role
export const getUsersByRole = async (req, res) => {
    const { role } = req.params;
    const result = await pool.query(`SELECT * FROM users WHERE role = $1`,[role])
    if(result.rows.length === 0){
        return res.status(400).json({"error": `role of ${role} does not exist`})
    }
    return res.json(result.rows)
}
//add new user
export const addUser = async (req, res) =>{
    const {username,fullname, email,password, role, } = req.body;
    if(!username || !fullname || !email || !password || !role ){
        return res.status(400).json({error: "all the fields are required!!"})
    }

    const result = await pool.query(
        `INSERT INTO users (username, fullname, email, password, role)
        VALUES($1, $2, $3, $4, $5)
        RETURNING*`, [username, fullname, email, password, role]

    )

   

    return res.status(201).json({
        "message": "user was added successfully",
        "result": result.rows[0]
    })
}
// update a user
export const updateUser = (req, res) => {
    const { id } = req.params
    const { newfullname, newemail, newrole,  is_active} = req.body
    const user = users.find((u) => u.id === Number(id))

    if(newfullname) {
        user.fullname = newfullname
    
    }
    if(newemail){
        user.email = newemail
    }
    if( newrole) {
        userRole = newrole
    }

    if(is_active){
        user.is_active = is_active
    }

    return res.json(users)

}

//delete user

export const deleteUser  = (req, res) => {
    //userid from the request parameters

    const userid = req.params.id

    const userIndex = users.findIndex((user) => user.id === Number(userid)) //returns the index of the user
const deletedUser = users.splice(userIndex, 1)

return res.json({ 
    message : "user deleted successfully",
    user: deletedUser[0]
})

}
