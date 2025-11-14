import { useEffect, useState, useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Card from "./components/Card";
import { ThemeContext } from "../context/ThemeContext";
import { LanguageContext } from "../context/LanguageContext";
import getHomeStyles from './styles/Home.styles.js';
import mockBolts from "./mockBolts.js";

const SavedBolts = ({ navigation }) => {
    const { theme } = useContext(ThemeContext);
    const { language } = useContext(LanguageContext);
    const [activeTab, setActiveTab] = useState('Requests');

    const styles = getHomeStyles(theme);

    const tabs = {
        Requests: language === 'hi' ? 'अनुरोध' : 'Requests',
        Offerings: language === 'hi' ? 'सहायताएँ' : 'Offerings',
    };

    const t = (en, hi) => (language === "hi" ? hi : en);

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>

            <View style={{ flexDirection: "row", width: "100%", marginBottom: 20,marginHorizontal:10 }}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{ width: "10%" }}
                >
                    <Ionicons name="arrow-back" size={26} color={theme.text} />
                </TouchableOpacity>

                {/* Heading */}
                <Text
                    style={{
                        flex: 1,
                        marginRight: "10%",
                        textAlign: "center",
                        color: theme.text,
                        fontSize: 18,
                    }}
                >
                    {t("Saved Bolts", "सेव्ड बोल्ट्स")}
                </Text>
            </View>

            {/**Tabs */}
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 5,
                    marginHorizontal: 10,
                    borderBottomWidth: 1,
                    borderBottomColor: theme.border,
                }}
            >
                <View style={[styles.toggleContainer, { width: '100%',justifyContent:'space-between',paddingHorizontal:0 }]}>
                    {Object.keys(tabs).map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.toggleButton, activeTab === tab && styles.activeToggle]}
                            onPress={() => setActiveTab(tab)}
                        >
                            <Text
                                style={[
                                    styles.toggleText,
                                    { color: theme.secondaryText },
                                    activeTab === tab && { color: theme.accent },
                                ]}
                            >
                                {tabs[tab]}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>


            {/* 💾 Content */}
            {mockBolts.length === 0 ? (
                <View style={{ alignItems: 'center', justifyContent: 'center', marginTop: '20%' }}>
                    <Ionicons name="save-outline" size={60} color={theme.secondaryText} />
                    <Text style={{
                        color: theme.secondaryText, textAlign: "center",
                        fontSize: 16,
                        marginTop: 10,
                        fontWeight: 700
                    }}>
                        {t("No saved bolts yet.", "अभी तक कोई सेव्ड बोल्ट्स नहीं हैं।")}
                    </Text>
                </View>

            ) : (
                <Card activeTab={activeTab} />
            )}
        </View>
    );
};


export default SavedBolts;
