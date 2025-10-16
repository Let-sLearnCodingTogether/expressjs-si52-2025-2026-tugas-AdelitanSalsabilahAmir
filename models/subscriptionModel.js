import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
  serviceName: { type: String, required: true },
  monthlyCost: { type: Number, required: true },
  renewalDate: { type: Date, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
});

export default mongoose.model("Subscription", subscriptionSchema);
