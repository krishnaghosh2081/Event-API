import express from "express";
import { getAllEvents,createEvent,getOneEvent,updateEvent,deleteEvent } from "../controllers/event.ts";

const api = express.Router();

api.route("/").get(getAllEvents).post(createEvent);
api.route("/:id").get(getOneEvent).put(updateEvent).delete(deleteEvent);

export default api;