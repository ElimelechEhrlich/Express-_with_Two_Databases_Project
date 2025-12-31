import supabase from "../db.js"

const validateuser = async (req, res) => {
    try {
        if ((req.body.username) && (req.body.password)) {
            const { data, error } = await supabase
                .from("users")
                .select("*")
                .eq("username", req.body.username)
                .eq("password", req.body.password)
            if (error) throw error
            if (data.length > 0) res.json({ massege: "Login successful" })
            else res.json({ massege: "Wrong username or password"  })
        }
        else res.sendStatus(400)
    } catch (error) {
        console.error(error)
        res.status(500).json({error})
    }
}

export {
    validateuser
}