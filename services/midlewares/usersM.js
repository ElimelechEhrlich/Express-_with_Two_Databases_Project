

const validateuserToNext = async (req, res, next) => {
    try {
        if ((req.body.username) && (req.body.password)) {
            const { data, error } = await supabase
                .from("users")
                .select("*")
                .eq("username", req.body.username)
                .eq("password", req.body.password)
            if (error) throw error
            else if (data.length > 0) next()
            else res.sendStatus(401)
        }
        else res.sendStatus(400)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error })
    }
}

const isUserExsist = async (req, res, next) => {
    try {
        const { data, error } = await supabase
            .from("users")
            .select("*")
            .eq("username", req.body.username)
        if (error) throw error
        if (data.length > 0) next()
        else res.sendStatus(404)
    } catch (error) {
        res.status(500).json({error})    
    }
}

export {
    validateuserToNext,
    isUserExsist
}