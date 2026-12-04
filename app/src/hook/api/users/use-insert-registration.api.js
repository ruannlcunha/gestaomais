import { USERS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useInsertRegistration() {
  const { toastError } = useToast();

  async function _insertRegistration(userId, classId, generatePayment) {
    const response = await axiosInstance.post(`${USERS_URL}/${userId}/classes/${classId}`, { generatePayment }, { showLoading: true });
    return response;
  }

  async function insertRegistration(userId, classId, generatePayment) {
    try {
      const response = await _insertRegistration(userId, classId, generatePayment)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { insertRegistration };
}
