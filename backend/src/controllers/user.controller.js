import User from "../models/User";

export const getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users);
};

export const CreateUser = async (req, res) => {
    const newUser = new User(req.body);
    await newUser.save();
    res.json(newUser);
}