import mongoose from "mongoose";

const CounterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 }
});

CounterSchema.methods.increment = async function() {
  this.seq += 1;
  return this.save();
};

const Counter = mongoose.model('Counter', CounterSchema);

const EventSchema = new mongoose.Schema({
    _id:{
    type: String,
    default: () => new mongoose.Types.UUID(),
  } , 
  title:{
    type: String,
    required: true,
    minLength: [2, "min length is 2 chars"],
    maxLength: [50, "max length is 50 chars"],
  },
  description: {
    type: String,
    required: true,
    minLength: [2, "min length is 2 chars"],
    maxLength: [300, "max length is 300 chars"],
  },
  date: {
    type: Date,
    required: true,
  },
  location: {
    type: String,
    required: true,
    minLength: [2, "min length is 2 chars"],
    maxLength: [50, "max length is 50 chars"],
  },
  latitude: {
    type: mongoose.Types.Decimal128,
    required: true,
  },
  longitude: {
    type: mongoose.Types.Decimal128,
    required: true,
  },
  organizerId: {
    type: Number,
    unique: true
  }
},
    { timestamps: true });


EventSchema.pre('save', async function() {
  if (this.isNew) {
    const counter = await Counter.findOneAndUpdate(
      { _id: 'organizerId' }, { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    this.organizerId = counter.seq;
  }
});

mongoose.set('toJSON', {
  virtuals: true,
  transform: (doc, converted) => {
    delete (converted as Partial<typeof converted>)._id;
  }
}); 

export default mongoose.model("Event", EventSchema);    