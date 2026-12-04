import { PAYMENTS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function usePay() {
  const { toastError } = useToast();

  async function _pay(paymentId) {
    const response = await axiosInstance.post(`${PAYMENTS_URL}/${paymentId}/pay`, {}, { showLoading: true });
    return response;
  }

  async function pay(paymentId) {
    try {
      const response = await _pay(paymentId)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { pay };
}
