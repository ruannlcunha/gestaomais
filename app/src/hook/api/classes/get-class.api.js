import { CLASSES_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useGetClass() {
  const { toastError } = useToast();

  async function _getClass(classId) {
    const response = await axiosInstance.get(`${CLASSES_URL}/${classId}`);
    return response.data
  }

  async function getClass(classId) {
    try {
      const response = await _getClass(classId)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { getClass };
}
