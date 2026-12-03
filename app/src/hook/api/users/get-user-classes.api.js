import { USERS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useGetUserClasses() {
  const { toastError } = useToast();

  async function _getUserClasses(userId) {
    const response = await axiosInstance.get(`${USERS_URL}/${userId}/classes`);
    return response.data
  }

  async function getUserClasses(userId) {
    try {
      const response = await _getUserClasses(userId)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { getUserClasses };
}
