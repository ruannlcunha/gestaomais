import { PAYMENTS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useGetPayment() {
  const { toastError } = useToast();

  async function _getPayment(paymentId) {
    const response = await axiosInstance.get(`${PAYMENTS_URL}/${paymentId}`);
    return response.data
  }

  async function getPayment(paymentId) {
    try {
      const response = await _getPayment(paymentId)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { getPayment };
}
