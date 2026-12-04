import { PAYMENTS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from '../..';

export function usePixPayment() {
  const { toastError } = useToast();

  async function _generatePix(paymentId) {
    const response = await axiosInstance.post(`${PAYMENTS_URL}/${paymentId}/pix`);
    return response.data;
  }

  async function generatePix(paymentId) {
    try {
      return await _generatePix(paymentId);
    } catch (error) {
      toastError(error);
    }
  }

  return { generatePix };
}