import { USERS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useUpdatePassword() {
  const { toastError } = useToast();

  async function _updatePassword(userId, actualPassword, newPassword) {
    const response = await axiosInstance.patch(`${USERS_URL}/${userId}/password`, { actualPassword, newPassword }, { showLoading: true });
    return response;
  }

  async function updatePassword(userId, actualPassword, newPassword) {
    try {
      const response = await _updatePassword(userId, actualPassword, newPassword)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { updatePassword };
}
