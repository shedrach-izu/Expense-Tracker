import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  icon: {
    type: String, // optional: you can store the icon name
    default: ""
  }
}, { timestamps: true });

export default mongoose.model("Category", categorySchema);



// import mongoose from "mongoose";

// const categorySchema = new mongoose.Schema({
//     food: {
//         type: Number,
//         default: 500
//     },
//     transport: {
//         type: Number,
//         default: 500
//     },
//     shopping: {
//         type: Number,
//         default: 500
//     },
//     bills: {
//         type: Number,
//         default: 500
//     },
//     entertainment: {
//         type: Number,
//         default: 500
//     },
//     health: {
//         type: Number,
//         default: 500
//     }
// })

// const category = mongoose.model("Category", categorySchema);
// export default category;