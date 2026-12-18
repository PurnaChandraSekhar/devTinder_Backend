import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose.connect('mongodb+srv://chanduchan225_db_user:qwer1234@mongodblearning.rmnb1wv.mongodb.net/devTinder')
};
