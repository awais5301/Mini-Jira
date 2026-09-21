import { useEffect, useState } from "react";
import { user } from "../api/user.api";
import defaultAvatar from '../assets/default-avatar.avif'

interface User {
    _id: string;
    Username: string;
    Email: string;
    Avatar: string;
    role: string;
}

const useMe = () => {

    const [userdata, setUserdata] = useState<User | null>(null);

    const fetchUser = async () => {
        const data = await user();

        setUserdata(data.user);
    };

    useEffect(() => {
        fetchUser();
    }, []);



const avatar = userdata?.Avatar || defaultAvatar;
const username = userdata?.Username
const Email = userdata?.Email
const role = userdata?.role

return {
    avatar,
    username,
    Email,
    role
};
};
export default useMe;