import Subscription from "../models/subscriptionModel.js";

export const getAll = async (req, res) => {
  const data = await Subscription.find({ user: req.user.id });
  res.json(data);
};

export const getById = async (req, res) => {
  const data = await Subscription.findOne({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!data) return res.status(404).json({ message: "Not found" });
  res.json(data);
};

export const create = async (req, res) => {
  const { serviceName, monthlyCost, renewalDate } = req.body;
  const subscription = new Subscription({
    serviceName,
    monthlyCost,
    renewalDate,
    user: req.user.id,
  });
  await subscription.save();
  res.status(201).json(subscription);
};

export const update = async (req, res) => {
  const { serviceName, monthlyCost, renewalDate } = req.body;
  const data = await Subscription.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { serviceName, monthlyCost, renewalDate },
    { new: true }
  );
  if (!data) return res.status(404).json({ message: "Not found" });
  res.json(data);
};

export const remove = async (req, res) => {
  const data = await Subscription.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!data) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted" });
};
