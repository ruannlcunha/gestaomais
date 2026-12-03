import { USERS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useUpdateUser() {
  const { toastError } = useToast();

  async function _updateUser(userId, data) {
    const response = await axiosInstance.patch(`${USERS_URL}/${userId}`, data, { showLoading: true });
    return response;
  }

  async function updateUser(userId, data) {
    try {
      const response = await _updateUser(userId, data)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { updateUser };
}
