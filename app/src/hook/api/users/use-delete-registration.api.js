import { USERS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useDeleteRegistration() {
  const { toastError } = useToast();

  async function _deleteRegistration(userId, classId) {
    const response = await axiosInstance.post(`${USERS_URL}/${userId}/classes/${classId}`, {}, { showLoading: true });
    return response;
  }

  async function deleteRegistration(userId, classId) {
    try {
      const response = await _deleteRegistration(userId, classId)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { deleteRegistration };
}
