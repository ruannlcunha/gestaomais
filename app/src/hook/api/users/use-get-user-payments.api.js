import { USERS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useGetUserPayments() {
  const { toastError } = useToast();

  async function _getUserPayments(userId) {
    const response = await axiosInstance.get(`${USERS_URL}/${userId}/payments`);
    return response.data
  }

  async function getUserPayments(userId) {
    try {
      const response = await _getUserPayments(userId)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { getUserPayments };
}
