import { CLASSES_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useDeleteClass() {
  const { toastError } = useToast();

  async function _deleteClass(classId) {
    const response = await axiosInstance.delete(`${CLASSES_URL}/${classId}`, {}, { showLoading: true });
    return response;
  }

  async function deleteClass(classId) {
    try {
      const response = await _deleteClass(classId)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { deleteClass };
}
