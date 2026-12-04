import { USERS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useGetAdmPanel() {
  const { toastError } = useToast();

  async function _getAdmPanel() {
    const response = await axiosInstance.get(`${USERS_URL}/adm/panel`);
    return response.data
  }

  async function getAdmPanel() {
    try {
      const response = await _getAdmPanel()
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { getAdmPanel };
}
