import { Request, Response } from 'express';
import { User } from '../db/schema/userSchema';
import { db } from '../db/config';

const getUsers = async (req: Request, res: Response) => {


    const users =  await User.find();// await db?.collection('usuario').find().toArray();

    if (!users) return res.status(404).json({ message: 'No users found' });

    res.json(users);
    
};

const getUserById = async (req: Request, res: Response) => {
    
    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json(user);

};

const createUser = async (req: Request, res: Response) => {
    const { name, email } = req.body;
    const newUser = new User({ name, email });
    await newUser.save();
    res.status(201).json(newUser);
};

const updateUser = async (req: Request, res: Response) => {
    const { name, email } = req.body;
    const user = await User.findByIdAndUpdate(
        req.params.id,
        { name, email },
        { new: true }
    );
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
};

const deleteUser = async (req: Request, res: Response) => {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(204).send();
};

export { getUsers, getUserById, createUser, updateUser, deleteUser };