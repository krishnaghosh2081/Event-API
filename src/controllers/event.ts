import Event from "../models/Event.ts";
import { type Request, type Response } from 'express';

// get all events
export const getAllEvents = async (req:Request, res:Response) => {
  try {
    const events = await Event.find();
    if (!events.length) {
      res.status(200).json({ msg: "No events in the DB" });
    } else {
      res.status(200).json({ events });
    }
  } catch (error) {
    res.status(500).json(error);
  }
};

// get one event
export const getOneEvent = async (req:Request, res:Response) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);

    if (event) {
      return res.status(200).json(event);
    }
    res.status(404).json({ msg: "I could not find that event :(" });
  } catch (error) {
    res.status(500).json(error);
  }
};

// create an event
export const createEvent = async (req:Request, res:Response) => {
  try {
    const { title, description, date, location, latitude,longitude,organizerId } = req.body;
    const event = await Event.create({ title, description, date, location, latitude,longitude,organizerId });
    res.status(201).json({ msg: "Event created successfully", event });
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

// update an event
export const updateEvent = async (req:Request, res:Response) => {
  try {
    const { id } = req.params;
    const { title, description, date, location, latitude,longitude,organizerId } = req.body;

    const event = await Event.findByIdAndUpdate(
      id,
      {
        title, description, date, location, latitude,longitude,organizerId
      },
      {
        new: true,
        runValidators: true,
        timestamps: { createdAt: false, updatedAt: true }
      },
    );

    if (!event) {
      res.status(404).json({ msg: "I could not find that event :(" });
    } else {
      res.status(200).json({ msg: "event updated!", event });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

// delete an event
export const deleteEvent = async (req:Request, res:Response) => {
  try {
    const { id } = req.params;
    const event = await Event.findByIdAndDelete(id);

    if (!event) {
      res.status(404).json({ msg: "I could not find that event :(" });
    } else {
      res.status(200).json({ msg: "event deleted!", event });
    }
  } catch (error) {
    res.status(500).json(error);
  }
};