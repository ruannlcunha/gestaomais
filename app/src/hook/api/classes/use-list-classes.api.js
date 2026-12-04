import { CLASSES_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useListClasses() {
  const { toastError } = useToast();

  async function _listClasses() {
    const response = await axiosInstance.get(`${CLASSES_URL}/`);
    return response.data
  }

  async function listClasses() {
    try {
      const response = await _listClasses()
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { listClasses };
}
