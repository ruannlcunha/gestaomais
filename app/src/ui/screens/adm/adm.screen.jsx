import { ScrollView, TextInput, View } from "react-native"
import { BodyBox, ClassCard, ContainerScreen, FooterMenu, Header, OptionCard, PanelCard, PaymentCard, TableComponent, TableRow, TableText, UserCard } from "../../components"
import { styles } from "./adm.style"
import { COLORS, ICONS, ROLES } from "../../../constants"
import { useEffect, useState } from "react"
import { router } from "expo-router"
import { useForm } from "../../../hook"
import { useLogout } from "../../../hook/api"
import { useAuth } from "../../../context/AuthContext"

const USER_MENUS = [
    { id: 1, text: "PAINEL", icon: ICONS.HOME },
    { id: 2, text: "TURMAS", icon: ICONS.CLASS_BLACK },
    { id: 3, text: "USUÁRIOS", icon: ICONS.USER },
]

const CLASSES_TEST = [
    { id: 1, name: "Turma de Terça Feira", color: "RED" },
    { id: 2, name: "Turma de Quarta Feira", color: "PURPLE" },
]

const USERS_DATA = [
    { id: 1, name: "João da Silva", cpf: "01234567890", email: "pessoa@mail.com" },
    { id: 2, name: "Maria da Silva", cpf: "01234567890", email: "pessoa@mail.com" },
    { id: 3, name: "Theo da Silva", cpf: "01234567890", email: "pessoa@mail.com" },
    { id: 4, name: "Helen da Silva", cpf: "01234567890", email: "pessoa@mail.com" },
    { id: 5, name: "Maicon da Silva", cpf: "01234567890", email: "pessoa@mail.com" },
]

const CLASSES_OPTIONS = [
    { id: 1, text: "Adicionar turma", icon: ICONS.CREATE_CLASS, onPress: () => { } }
]

const USERS_OPTIONS = [
    { id: 1, text: "Adicionar usuário", icon: ICONS.REGISTER_WHITE, onPress: () => { } }
]

function PanelMenu({ user }) {
    const { logout } = useLogout()

    const PANEL_OPTIONS = [
        { id: 1, text: "Alterar senha", icon: ICONS.KEY, onPress: () => { router.push(`/users/${user.id}/password`) } },
        { id: 2, text: "Sair da conta", icon: ICONS.LOGOUT, onPress: handleLogout },
    ]

    function handleLogout() {
        if (logout()) {
            router.replace("/start")
        }
    }

    return (
        <View style={styles.body}>
            <BodyBox title={"DADOS RELEVANTES"} style={{ height: "65%", marginBottom: 10 }}>
                <PanelCard title={"Alunos Matriculados"} value={10} icon={ICONS.USER_WHITE} />
                <PanelCard title={"Turmas Abertas"} value={10} icon={ICONS.CLASS} />
                <PanelCard title={"Mensalidades Pendentes"} value={10} icon={ICONS.PENDING_WHITE} />
                <PanelCard title={"Mensalidades Vencidas"} value={10} icon={ICONS.ALERT_WHITE} />
            </BodyBox>
            <BodyBox title={"CONFIGURAÇÕES"} style={{ height: "30%", marginBottom: 10 }}>
                <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                    {
                        PANEL_OPTIONS.map((option, i) => <OptionCard key={i} option={option} role={ROLES.ADM} />)
                    }
                </ScrollView>
            </BodyBox>
        </View>
    )
}

function ClassesMenu() {
    const { formData, handleChange } = useForm({ filter: "" })
    const [classes, setClasses] = useState([])

    useEffect(() => {
        const newClasses = fetchClasses()
        if (formData.filter) {
            const filteredClasses = newClasses.filter(_class => _class.name.toLocaleLowerCase().includes(formData.filter.toLocaleLowerCase()))
            setClasses(filteredClasses)
        }
        else {
            setClasses(newClasses)
        }
    }, [formData.filter])

    function fetchClasses() {
        return CLASSES_TEST
    }

    return (
        <View style={styles.body}>
            <BodyBox title={"TURMAS"} style={{ height: "65%", marginBottom: 10 }}>
                <TextInput
                    style={styles.filterInput}
                    value={formData.filter}
                    onChangeText={(text) => handleChange("filter", text)}
                    placeholder="Pesquisar Turmas."
                />
                <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                    {
                        classes.map((_class, i) => <ClassCard key={i} classObj={_class} />)
                    }
                </ScrollView>
            </BodyBox>

            <BodyBox title={"OPÇÕES"} style={{ height: "30%", marginBottom: 10 }}>
                <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                    {
                        CLASSES_OPTIONS.map((option, i) => <OptionCard key={i} option={option} role={ROLES.ADM} />)
                    }
                </ScrollView>
            </BodyBox>
        </View>
    )
}

function UsersMenu() {
    const { formData, handleChange } = useForm({ filter: "" })
    const [users, setUsers] = useState([])

    useEffect(() => {
        const newUsers = fetchUsers()
        if (formData.filter) {
            const filteredUsers = newUsers.filter(_user => _user.name.toLocaleLowerCase().includes(formData.filter.toLocaleLowerCase()))
            setUsers(filteredUsers)
        }
        else {
            setUsers(newUsers)
        }
    }, [formData.filter])

    function fetchUsers() {
        return USERS_DATA
    }

    return (
        <View style={styles.body}>
            <BodyBox title={"USUÁRIOS"} style={{ height: "65%", marginBottom: 10 }}>
                <TextInput
                    style={styles.filterInput}
                    value={formData.filter}
                    onChangeText={(text) => handleChange("filter", text)}
                    placeholder="Pesquisar Usuários."
                />

                <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                    {
                        users.map((_user, i) => <UserCard key={i} userObj={_user} />)
                    }
                </ScrollView>

            </BodyBox>

            <BodyBox title={"OPÇÕES"} style={{ height: "30%", marginBottom: 10 }}>
                <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                    {
                        USERS_OPTIONS.map((option, i) => <OptionCard key={i} option={option} role={ROLES.ADM} />)
                    }
                </ScrollView>
            </BodyBox>
        </View>
    )
}

export function AdmScreen() {
    const [selectedMenuId, setSelectedMenuId] = useState(1)
    const { user } = useAuth();

    return (
        <ContainerScreen style={[{ backgroundColor: COLORS.DARK_PRIMARY_ADM }]}>
            <View style={styles.screen}>
                <Header role={ROLES.ADM} />
                {
                    selectedMenuId === 1 ?
                        <PanelMenu user={user} />
                        : selectedMenuId === 2 ?
                            <ClassesMenu />
                            : <UsersMenu />
                }
                <FooterMenu menusArr={USER_MENUS} selectedMenuId={selectedMenuId} setSelectedMenuId={setSelectedMenuId} />
            </View>
        </ContainerScreen>
    )
}   