export { ICONS } from "./images/icons.img"
export { SOUNDS } from "./audios/sounds.constant"
export { MUSICS } from "./audios/musics.constant"
export { COLORS } from "./styles/colors.constant"

export const BASE_API_URL = "https://9md3nq9h-8080.brs.devtunnels.ms/"
export const USERS_URL = "/users"
export const CLASSES_URL = "/classes"
export const PAYMENTS_URL = "/payments"

export const JWT_TOKEN_KEY = "auth_jwt_token";
export const JWT_USER_KEY = "auth_user_data";

export const ROLES = {
    USER: "USER",
    ADM: "ADM",
}

export const MONTHS = {
    '01': "Janeiro",
    '02': "Fevereiro",
    '03': "Março",
    '04': "Abril",
    '05': "Maio",
    '06': "Junho",
    '07': "Julho",
    '08': "Agosto",
    '09': "Setembro",
    '10': "Outubro",
    '11': "Novembro",
    '12': "Dezembro",
}

export const PAYMENT_STATES = {
    PAID: "Pago",
    EXPIRED: "Vencido",
    PENDING: "Pendente",
}

export const PAYMENT_CATEGORY = { PENDING: "PENDING", ENDED: "ENDED" }