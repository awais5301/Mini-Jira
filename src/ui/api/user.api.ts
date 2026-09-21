import { apiClient } from './client';

const user = async () => {
  return await apiClient('/users/me');
};

interface UpdateUserData {
  Username?: string;
  Email?: string;
  Avatar?: string;
  CurrentPassword?: string;
  Password?: string;
}

const update = async (data: UpdateUserData) => {
  const res = await apiClient('/users/me', {
    method: 'PUT',
    body: JSON.stringify(data),
  });

  console.log(res);

  return res;
};

export { user, update };