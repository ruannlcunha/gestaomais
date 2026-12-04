import * as userRepository from '../../repository/user.repository.js';
import * as classRepository from '../../repository/class.repository.js';
import * as paymentRepository from '../../repository/payment.repository.js';

export async function getAdmPanelService() {
    const registeredUsers = await userRepository.countUsuarioMatricula()
    const openClasses = await classRepository.countTurma()
    const pendingPayments = await paymentRepository.countPendingPayments()
    const expiredPayments = await paymentRepository.countExpiredPayments()

    return {
        registeredUsers,
        openClasses,
        pendingPayments,
        expiredPayments
    }
}