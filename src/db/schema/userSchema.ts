import { Schema, model } from 'mongoose';
import { IUser } from '../../models/user';

const userSchema = new Schema<IUser>({
    first_name: {
        type: String,
        required: true,
        trim: true
    },
    last_name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    }
});

const User = model<IUser>('User', userSchema, 'usuario');

export { userSchema, User };