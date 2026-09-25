import { useAuth } from "../context/AuthContext";
import defaultAvatar from "../assets/default-avatar.avif";

const useMe = () => {
  const {
    userdata,
    loading,
    fetchUser,
    clearUser,
    setUserdata,
  } = useAuth();

  const avatar =
    userdata?.Avatar && userdata.Avatar.trim() !== ""
      ? userdata.Avatar
      : defaultAvatar;

  const username = userdata?.Username;
  const Email = userdata?.Email;
  const role = userdata?.role;

  return {
    userdata,
    avatar,
    username,
    Email,
    role,
    loading,
    fetchUser,
    clearUser,
    setUserdata,
  };
};

export default useMe;