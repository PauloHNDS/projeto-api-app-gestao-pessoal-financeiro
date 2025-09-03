import { Document, Types } from 'mongoose';

interface IUser extends Document {
    id: Types.ObjectId;
    first_name:string;
    last_name:string;
    email:string;
    password:string;
}

export { IUser };