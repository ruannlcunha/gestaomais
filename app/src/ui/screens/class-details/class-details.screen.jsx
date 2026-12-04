import { ScrollView, Text, View } from "react-native"
import { BodyBox, ContainerScreen, DeleteClassModal, FooterBack, Header, ImageComponent, OptionCard, RegisterUserModal, TableComponent, TableContent, TableRow, TableText, UserCard } from "../../components"
import { styles } from "./class-details.style"
import { COLORS, ICONS, ROLES } from "../../../constants"
import { useEffect, useState } from "react"
import { useLocalSearchParams } from "expo-router"
import { currencyFormatter } from "../../../utils"
import { useGetClass, useListRegisteredUsers } from "../../../hook/api"
import { useAuth } from "../../../context/AuthContext"
import { router } from "expo-router"


export function ClassDetailsScreen() {
    const { user } = useAuth()
    const { getClass } = useGetClass()
    const { listRegisteredUsers } = useListRegisteredUsers()
    const [classObj, setClassObj] = useState(null)
    const [registeredUsers, setRegisteredUsers] = useState([])
    const { classId } = useLocalSearchParams()
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const OPTIONS = [
        { id: 1, text: "Matricular usuário", icon: ICONS.REGISTER_WHITE, onPress: () => { setIsRegisterModalOpen(true) } },
        { id: 2, text: "Alterar turma", icon: ICONS.EDIT, onPress: () => { router.push(`classes/${classId}/change`) } },
        { id: 3, text: "Remover turma", icon: ICONS.DELETE, color: COLORS.RED, onPress: () => { setIsDeleteModalOpen(true) } },
    ]

    useEffect(() => {
        fetchClass()
        fetchRegisteredUsers()
    }, [classId])

    async function fetchClass() {
        const _class = await getClass(classId)
        setClassObj(_class)
    }

    async function fetchRegisteredUsers() {
        const registeredUsers = await listRegisteredUsers(classId)
        setRegisteredUsers(registeredUsers)
    }

    return (
        <ContainerScreen style={[{ backgroundColor: COLORS.DARK_PRIMARY_USR }]}>
            <View style={styles.screen}>
                <Header />
                <View style={styles.body}>
                    {classObj ?
                        <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                            <DeleteClassModal
                                visible={isDeleteModalOpen}
                                onClose={() => { setIsDeleteModalOpen(false) }
                                }
                                classId={classObj.id}
                                className={classObj.name}
                                onSuccess={() => { router.back() }}
                            />
                            <RegisterUserModal
                                visible={isRegisterModalOpen}
                                onClose={() => setIsRegisterModalOpen(false)}
                                classId={classObj.id}
                                registeredUsers={registeredUsers}
                                onSuccess={() => {
                                    fetchRegisteredUsers();
                                }}
                            />

                            <BodyBox title={"INFORMAÇÕES DA TURMA"} style={{ marginVertical: 10 }}>
                                <View style={styles.headerDetails}>
                                    <View style={[styles.classImg, classObj.color && { backgroundColor: COLORS[classObj.color] }]}>
                                        <ImageComponent data={ICONS.CLASS} style={{ width: "90%", height: "90%" }} />
                                    </View>
                                    <TableComponent style={{ width: "75%" }}>
                                        <TableRow>
                                            <TableText style={[styles.dataTableText, styles.dataTableTitle]}>Nome</TableText>
                                        </TableRow>
                                        <TableRow style={{ marginBottom: 5 }}>
                                            <TableText style={[styles.dataTableText]} adjustsFontSizeToFit>{classObj.name}</TableText>
                                        </TableRow>
                                    </TableComponent>
                                </View>
                                <TableComponent style={{ width: "90%" }}>
                                    <TableRow style={{ marginTop: 5 }}>
                                        <TableText style={[styles.dataTableText, styles.dataTableTitle]}>Descrição</TableText>
                                    </TableRow>
                                    <TableRow style={{ marginBottom: 5 }}>
                                        <TableContent style={{ width: "100%", height: 150 }}>
                                            <ScrollView style={{ width: "100%" }}>
                                                <Text style={[styles.classDescription]} selectable>{classObj.description}</Text>
                                            </ScrollView>
                                        </TableContent>
                                    </TableRow>

                                    <TableRow>
                                        <TableText style={[styles.dataTableText, styles.dataTableTitle, { backgroundColor: COLORS.DARK_PRIMARY_USR }]}>Mensalidade</TableText>
                                    </TableRow>
                                    <TableRow>
                                        <TableText style={[styles.dataTableSubText, styles.dataTableTitle, { width: "65%" }]} adjustsFontSizeToFit>
                                            Dia de Cobrança:
                                        </TableText>
                                        <TableText style={[styles.dataTableSubText, { width: "35%" }]} adjustsFontSizeToFit>
                                            {classObj.paymentDay}
                                        </TableText>
                                    </TableRow>
                                    <TableRow>
                                        <TableText style={[styles.dataTableSubText, styles.dataTableTitle, { width: "65%" }]} adjustsFontSizeToFit>
                                            Dia de Vencimento:
                                        </TableText>
                                        <TableText style={[styles.dataTableSubText, { width: "35%" }]} adjustsFontSizeToFit>
                                            {classObj.dueDay}
                                        </TableText>
                                    </TableRow>
                                    <TableRow>
                                        <TableText style={[styles.dataTableSubText, styles.dataTableTitle, { width: "65%" }]} adjustsFontSizeToFit>
                                            Valor da Mensalidade:
                                        </TableText>
                                        <TableText style={[styles.dataTableSubText, { width: "35%" }]} adjustsFontSizeToFit>
                                            R${currencyFormatter.format(classObj.paymentValue)}
                                        </TableText>
                                    </TableRow>
                                    <TableRow style={{ marginBottom: 5 }}>
                                        <TableText style={[styles.dataTableSubText, styles.dataTableTitle, { width: "65%" }]} adjustsFontSizeToFit>
                                            Valor da Matrícula:
                                        </TableText>
                                        <TableText style={[styles.dataTableSubText, { width: "35%" }]} adjustsFontSizeToFit>
                                            R${currencyFormatter.format(classObj.registrationValue)}
                                        </TableText>
                                    </TableRow>

                                </TableComponent>
                            </BodyBox>
                            {user.role === ROLES.ADM ?
                                <>
                                    <BodyBox title={"USUÁRIOS MATRICULADOS"} style={{ marginVertical: 10, height: 300 }}>
                                        <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }} nestedScrollEnabled>
                                            {
                                                registeredUsers?.map((registeredUser, i) => <UserCard key={i} userObj={registeredUser} canUnregister={true} />)
                                            }
                                        </ScrollView>
                                    </BodyBox>
                                    <BodyBox title={"OPÇÕES"} style={{ marginTop: 10 }}>
                                        {
                                            OPTIONS.map((option, i) => <OptionCard key={i} option={option} />)
                                        }
                                    </BodyBox>
                                </>
                                : null}
                        </ScrollView>
                        : null}
                </View>
                <FooterBack />
            </View>
        </ContainerScreen>
    )
}   