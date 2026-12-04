import { USERS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useListUsers() {
  const { toastError } = useToast();

  async function _listUsers() {
    const response = await axiosInstance.get(`${USERS_URL}/`);
    return response.data
  }

  async function listUsers() {
    try {
      const response = await _listUsers()
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { listUsers };
}
