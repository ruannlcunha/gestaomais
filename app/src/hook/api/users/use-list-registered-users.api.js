import { USERS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useListRegisteredUsers() {
  const { toastError } = useToast();

  async function _listRegisteredUsers(classId) {
    const response = await axiosInstance.get(`${USERS_URL}/classes/${classId}`);
    return response.data
  }

  async function listRegisteredUsers(classId) {
    try {
      const response = await _listRegisteredUsers(classId)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { listRegisteredUsers };
}
