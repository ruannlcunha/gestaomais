import { ScrollView, TextInput, View } from "react-native"
import { BodyBox, ClassCard, ContainerScreen, FooterMenu, Header, OptionCard, PanelCard, UserCard } from "../../components"
import { styles } from "./adm.style"
import { COLORS, ICONS, ROLES } from "../../../constants"
import { useEffect, useState } from "react"
import { router } from "expo-router"
import { useForm } from "../../../hook"
import { useGetAdmPanel, useListClasses, useListUsers, useLogout, useSocket } from "../../../hook/api"
import { useAuth } from "../../../context/AuthContext"

const USER_MENUS = [
    { id: 1, text: "PAINEL", icon: ICONS.HOME },
    { id: 2, text: "TURMAS", icon: ICONS.CLASS_BLACK },
    { id: 3, text: "USUÁRIOS", icon: ICONS.USER },
]

const CLASSES_OPTIONS = [
    { id: 1, text: "Adicionar turma", icon: ICONS.CREATE_CLASS, onPress: () => { router.push("classes/create") } }
]

const USERS_OPTIONS = [
    { id: 1, text: "Adicionar usuário", icon: ICONS.REGISTER_WHITE, onPress: () => { router.push("users/create") } }
]

function PanelMenu({ user }) {
    const { logout } = useLogout()
    const { getAdmPanel } = useGetAdmPanel()
    const [admPanelData, setAdmPanelData] = useState(null)
    const PANEL_OPTIONS = [
        { id: 1, text: "Alterar senha", icon: ICONS.KEY, onPress: () => { router.push(`/users/${user.id}/password`) } },
        { id: 2, text: "Sair da conta", icon: ICONS.LOGOUT, onPress: handleLogout },
    ]

    useEffect(() => {
        fetchAdmPanelData()
    }, [])

    async function fetchAdmPanelData() {
        const response = await getAdmPanel()
        if (response) setAdmPanelData(response)
    }

    function handleLogout() {
        if (logout()) {
            router.replace("/start")
        }
    }

    return (
        <View style={styles.body}>
            <BodyBox title={"DADOS RELEVANTES"} style={{ height: "65%", marginBottom: 10 }}>
                {admPanelData ?
                    <>
                        <PanelCard title={"Alunos Matriculados"} value={admPanelData.registeredUsers} icon={ICONS.USER_WHITE} />
                        <PanelCard title={"Turmas Abertas"} value={admPanelData.openClasses} icon={ICONS.CLASS} />
                        <PanelCard title={"Mensalidades Pendentes"} value={admPanelData.pendingPayments} icon={ICONS.PENDING_WHITE} />
                        <PanelCard title={"Mensalidades Vencidas"} value={admPanelData.expiredPayments} icon={ICONS.ALERT_WHITE} />
                    </>
                    : null}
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
    const { socket } = useSocket()
    const { listClasses } = useListClasses()
    const { formData, handleChange } = useForm({ filter: "" })
    const [classes, setClasses] = useState([])
    const [classesData, setClassesData] = useState([])

    useEffect(() => {
        fetchClasses()
        socket.on("classes", async () => {
            fetchClasses()
        });
    }, [])

    useEffect(() => {
        if (classesData) {
            if (formData.filter) {
                const filteredClasses = classesData.filter(_class => _class.name.toLocaleLowerCase().includes(formData.filter.toLocaleLowerCase()))
                setClasses(filteredClasses)
            }
            else {
                setClasses(classesData)
            }
        }
    }, [formData.filter, classesData])

    async function fetchClasses() {
        const response = await listClasses()
        if (response) setClassesData(response)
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
    const { socket } = useSocket()
    const { listUsers } = useListUsers()
    const { formData, handleChange } = useForm({ filter: "" })
    const [usersData, setUsersData] = useState([])
    const [users, setUsers] = useState([])

    useEffect(() => {
        fetchUsers()
        socket.on("users", async () => {
            fetchUsers()
        });
    }, [])

    useEffect(() => {
        if (usersData) {
            if (formData.filter) {
                const filteredUsers = usersData.filter(_user => _user.name.toLocaleLowerCase().includes(formData.filter.toLocaleLowerCase()))
                setUsers(filteredUsers)
            }
            else {
                setUsers(usersData)
            }
        }
    }, [formData.filter, usersData])

    async function fetchUsers() {
        const response = await listUsers()
        if (response) setUsersData(response)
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