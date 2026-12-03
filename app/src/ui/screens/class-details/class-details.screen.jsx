import { ScrollView, Text, View } from "react-native"
import { BodyBox, ContainerScreen, FooterBack, Header, ImageComponent, TableComponent, TableContent, TableRow, TableText } from "../../components"
import { styles } from "./class-details.style"
import { COLORS, ICONS } from "../../../constants"
import { useEffect, useState } from "react"
import { useLocalSearchParams } from "expo-router"
import { currencyFormatter } from "../../../utils"
import { useGetClass } from "../../../hook/api"

export function ClassDetailsScreen() {
    const { getClass } = useGetClass()
    const [classObj, setClassObj] = useState(null)
    const { classId } = useLocalSearchParams()

    useEffect(() => {
        fetchClass()
    }, [classId])

    async function fetchClass() {
        const _class = await getClass(classId)
        setClassObj(_class)
    }

    return (
        <ContainerScreen style={[{ backgroundColor: COLORS.DARK_PRIMARY_USR }]}>
            <View style={styles.screen}>
                <Header />
                <View style={styles.body}>
                    {classObj ?
                        <BodyBox title={"INFORMAÇÕES DA TURMA"} style={{ marginVertical: 10, height: "90%" }}>
                            <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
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
                                        <TableText style={[styles.dataTableText, styles.dataTableTitle, {backgroundColor: COLORS.DARK_PRIMARY_USR}]}>Mensalidade</TableText>
                                    </TableRow>
                                    <TableRow>
                                        <TableText style={[styles.dataTableSubText, styles.dataTableTitle, {width: "65%"}]} adjustsFontSizeToFit>
                                            Dia de Cobrança:
                                        </TableText>
                                        <TableText style={[styles.dataTableSubText, {width: "35%"}]} adjustsFontSizeToFit>
                                            {classObj.paymentDay}
                                        </TableText>
                                    </TableRow>
                                    <TableRow>
                                        <TableText style={[styles.dataTableSubText, styles.dataTableTitle, {width: "65%"}]} adjustsFontSizeToFit>
                                            Dia de Vencimento:
                                        </TableText>
                                        <TableText style={[styles.dataTableSubText, {width: "35%"}]} adjustsFontSizeToFit>
                                            {classObj.dueDay}
                                        </TableText>
                                    </TableRow>
                                    <TableRow>
                                        <TableText style={[styles.dataTableSubText, styles.dataTableTitle, {width: "65%"}]} adjustsFontSizeToFit>
                                            Valor da Mensalidade:
                                        </TableText>
                                        <TableText style={[styles.dataTableSubText, {width: "35%"}]} adjustsFontSizeToFit>
                                            R${currencyFormatter.format(classObj.paymentValue)}
                                        </TableText>
                                    </TableRow>
                                    <TableRow style={{ marginBottom: 5 }}>
                                        <TableText style={[styles.dataTableSubText, styles.dataTableTitle, {width: "65%"}]} adjustsFontSizeToFit>
                                            Valor da Matrícula:
                                        </TableText>
                                        <TableText style={[styles.dataTableSubText, {width: "35%"}]} adjustsFontSizeToFit>
                                            R${currencyFormatter.format(classObj.registrationValue)}
                                        </TableText>
                                    </TableRow>

                                </TableComponent>
                            </ScrollView>
                        </BodyBox>
                        : null}
                </View>
                <FooterBack />
            </View>
        </ContainerScreen>
    )
}   