import { CLASSES_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useUpdateClass() {
  const { toastError } = useToast();

  async function _updateClass(classId, data) {
    const response = await axiosInstance.patch(`${CLASSES_URL}/${classId}`, data, { showLoading: true });
    return response;
  }

  async function updateClass(classId, data) {
    try {
      const response = await _updateClass(classId, data)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { updateClass };
}
