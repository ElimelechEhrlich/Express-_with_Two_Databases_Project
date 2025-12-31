import express from "express"
import { addMessage, deleteMessageById, getMessageByUser, getMessagesSortedByCreated_at, updateMessageById } from "../controllers/messagesC.js"
import { validateFieldsInBody, validateUsersMessage } from "../midlewares/messagesM.js"
import { validateUserToNext } from "../midlewares/usersM.js"



const router = express.Router()

router.post("/", validateUserToNext, validateFieldsInBody, addMessage)
router.get("/", validateUserToNext, getMessagesSortedByCreated_at)
router.get("/user/:userId", validateUserToNext, getMessageByUser)
router.put("/:id", validateUserToNext, validateUsersMessage, updateMessageById)
router.delete("/:id",validateUserToNext, validateUsersMessage, deleteMessageById)

export default router