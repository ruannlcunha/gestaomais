import { PAYMENTS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function usePayManual() {
  const { toastError } = useToast();

  async function _payManual(paymentId, observation) {
    const response = await axiosInstance.post(`${PAYMENTS_URL}/${paymentId}/pay/manual`, { observation }, { showLoading: true });
    return response;
  }

  async function payManual(paymentId, observation) {
    try {
      const response = await _payManual(paymentId, observation)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { payManual };
}
