import { CLASSES_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useCreateClass() {
  const { toastError } = useToast();

  async function _createClass(name, description, color, paymentDay, dueDay, paymentValue, registrationValue) {
    const response = await axiosInstance.post(`${CLASSES_URL}/`, { name, description, color, paymentDay, dueDay, paymentValue, registrationValue }, { showLoading: true });
    return response;
  }

  async function createClass(name, description, color, paymentDay, dueDay, paymentValue, registrationValue) {
    try {
      const response = await _createClass(name, description, color, paymentDay, dueDay, paymentValue, registrationValue)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { createClass };
}
