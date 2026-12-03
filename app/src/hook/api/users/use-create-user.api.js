import { USERS_URL } from '../../../constants';
import { axiosInstance } from '../_base/axios-instance.api';
import { useToast } from "../..";

export function useCreateUser() {
  const { toastError } = useToast();

  async function _createUser(name, cpf, email, password) {
    const response = await axiosInstance.post(`${USERS_URL}/`, { name, cpf, email, password }, { showLoading: true });
    return response;
  }

  async function createUser(name, cpf, email, password) {
    try {
      const response = await _createUser(name, cpf, email, password)
      return response;
    } catch (error) {
      toastError(error)
    }
  }

  return { createUser };
}
