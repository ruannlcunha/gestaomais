import { USERS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useGetUser() {
  const { toastError } = useToast();

  async function _getUser(userId) {
    const response = await axiosInstance.get(`${USERS_URL}/${userId}`);
    return response.data
  }

  async function getUser(userId) {
    try {
      const response = await _getUser(userId)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { getUser };
}
