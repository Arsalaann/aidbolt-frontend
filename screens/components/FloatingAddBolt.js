import { useState, useEffect, useContext } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
    TextInput,
    Alert,
    Pressable,
    Linking
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as Location from "expo-location";
import * as NavigationBar from 'expo-navigation-bar';
import { ThemeContext } from "../../context/ThemeContext";
import getAddRequestStyles from "../styles/AddRequest.styles";

const FloatingAddBolt = ({ theme, language, locations, setCurrentLocation }) => {
    const navigation = useNavigation();
    const styles1 = getAddRequestStyles(theme);

    const {themeMode}=useContext(ThemeContext);

    const [modalVisible, setModalVisible] = useState(false);
    const [description, setDescription] = useState("");
    const [selectedRequestType, setSelectedRequestType] = useState("I Need");
    const [boltPostPressed, setBoltPostPressed] = useState(false);

    const requestTypesEn = ["I Need", "I Offer"];
    const requestTypesHi = ["मुझे चाहिए", "मैं दे रहा हूँ"];

    useEffect(()=>{
        NavigationBar.setVisibilityAsync('hidden');
    },[]);

    // 🟢 Sync translation for request type
    useEffect(() => {
        if (language === "hi") {
            if (selectedRequestType === "I Need") setSelectedRequestType("मुझे चाहिए");
            else if (selectedRequestType === "I Offer") setSelectedRequestType("मैं दे रहा हूँ");
        } else {
            if (selectedRequestType === "मुझे चाहिए") setSelectedRequestType("I Need");
            else if (selectedRequestType === "मैं दे रहा हूँ") setSelectedRequestType("I Offer");
        }
    }, [language]);

    const getCurrentLocation = async () => {
        try {
            // Ask for permission
            const { status } = await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                setBoltPostPressed(false);
                return Alert.alert(
                    language === "hi" ? "स्थान अनुमति आवश्यक" : "Location Permission Needed",
                    language === "hi"
                        ? "कृपया अपने फोन की सेटिंग्स में जाकर स्थान की अनुमति सक्षम करें ताकि आप बोल्ट पोस्ट कर सकें।"
                        : "Please enable location access in your phone settings to post a Bolt.",
                    [
                        { text: language === 'hi' ? 'रद्द करें' : 'Cancel', style: 'cancel' },
                        {
                            text: language === 'hi' ? 'सेटिंग खोलें' : 'Open Settings',
                            onPress: () => Linking.openSettings(),
                        },
                    ]
                );
            }

            // ✅ Get current location since permission was granted
            const loc = await Location.getCurrentPositionAsync({});

            // ✅ Reverse geocode to get human-readable address
            const address = await Location.reverseGeocodeAsync(loc.coords);

            if (address.length > 0) {
                const a = address[0];
                const fullAddress = [
                    a.name,
                    a.street,
                    a.district,
                    a.city,
                    a.region,
                    a.country,
                    a.postalCode,
                ]
                    .filter(Boolean)
                    .join(', ');

                // Set full address to state
                if (typeof setCurrentLocation === 'function') {
                    setCurrentLocation(fullAddress);
                }
            } else {
                if (typeof setCurrentLocation === 'function') {
                    setCurrentLocation(language === 'hi' ? 'अज्ञात स्थान' : 'Unknown Location');
                }
            }
            if (boltPostPressed)
                handlePostBolt();

        } catch (err) {
            console.log('Error fetching location:', err);
            if (typeof setCurrentLocation === 'function') {
                setCurrentLocation(language === 'hi' ? 'स्थान प्राप्त नहीं हुआ' : 'Location not available');
            }
        }
    }

    const handlePostBolt = () => {
        if (description.length < 1) {
            Alert.alert('Description needed', 'Please proveide details of your bolt');
            return;
        }
        if (!locations[0].name) {
            setBoltPostPressed(true);
            getCurrentLocation();
            return;
        }
        setBoltPostPressed(false);
        Alert.alert("Bolt Posted", description);
        setDescription('');
        setModalVisible(false);
    };


    const requestTypes = language === "hi" ? requestTypesHi : requestTypesEn;

    return (
        <>
            {/* ➕ Floating Add Button */}
            <View style={styles.wrapper}>
                <View style={styles.overflowContainer}>
                    <TouchableOpacity
                        style={[styles.floatingButton, { backgroundColor:theme.accent, borderWidth:5, borderColor: "#2c2c2c1f" }]}
                        activeOpacity={0.8}
                        onPress={() => setModalVisible(true)}
                    >
                        <MaterialCommunityIcons
                            name="flash"
                            size={90}
                            color="#fff"
                            style={[
                                styles.boltIcon,
                                themeMode==='light' && 
                                {
                                    textShadowColor: theme.secondaryText,
                                    textShadowOffset: { width: 0, height: 0 },
                                    textShadowRadius: 8,
                                },
                            ]}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {/* 🪩 Modal */}
            <Modal
                transparent
                visible={modalVisible}
                animationType="fade"
                onRequestClose={() => setModalVisible(false)}
                statusBarTranslucent
            >
                {/* Overlay */}
                <Pressable
                    style={{
                        backgroundColor: theme.overlay,
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                    }}
                    onPress={() => setModalVisible(false)}
                />

                {/* Centered Modal Content */}
                <View
                    style={[
                        styles.modalContainer,
                        {
                            backgroundColor: theme.background,
                            borderWidth: 1,
                            borderColor: "#a6a4afff",
                        },
                    ]}
                >
                    <Text
                        style={{
                            textAlign: "center",
                            fontSize: 18,
                            color: theme.text,
                            marginBottom: 10,
                        }}
                    >
                        {language === "hi" ? "बोल्ट जोड़ें" : "Add Bolt"}
                    </Text>

                    {/* 📝 Description Input */}
                    <View style={{ position: "relative", marginBottom: 10 }}>
                        <TextInput
                            style={[
                                styles1.input,
                                { paddingBottom: 30, fontWeight: "500" },
                            ]}
                            placeholder={
                                language === "hi" ? "विवरण दर्ज करें..." : "Type your bolt..."
                            }
                            placeholderTextColor={theme.secondaryText}
                            value={description}
                            onChangeText={setDescription}
                            multiline
                        />
                        <View
                            style={{
                                position: "absolute",
                                right: 10,
                                bottom: 5,
                                flexDirection: "row",
                            }}
                        >
                            <TouchableOpacity
                                onPress={() => Alert.alert("Voice Input", "Start speaking...")}
                            >
                                <Ionicons name="mic-outline" size={22} color={theme.accent} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* 🔘 Toggle Buttons */}
                    <View style={[styles1.row]}>
                        {requestTypes.map((item) => (
                            <TouchableOpacity
                                key={item}
                                onPress={() => setSelectedRequestType(item)}
                                style={[
                                    styles1.chip,
                                    selectedRequestType === item && styles1.chipSelected,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles1.chipText,
                                        selectedRequestType === item && styles1.chipTextSelected,
                                    ]}
                                >
                                    {item}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <View style={{ flexDirection: 'row' }}>


                        <TouchableOpacity
                            style={[styles.postButton, { backgroundColor: theme.accent, flex: 1 }]}
                            onPress={handlePostBolt}
                        >
                            <Text
                                style={{ color: "#fff", fontWeight: "700", fontSize: 16 }}
                            >
                                {language === "hi" ? "बोल्ट पोस्ट करें" : "Post Bolt"}
                            </Text>
                        </TouchableOpacity>

                        {/* 🚀 Post Bolt Button */}
                        <TouchableOpacity
                            style={[styles.postButton, { flex: 1 }]}
                            onPress={() => {
                                setModalVisible(false);
                                navigation.navigate("AddRequest", { desc: description, srt: selectedRequestType, });
                            }}
                        >
                            <Text
                                style={{ color: theme.accent, fontWeight: "700", fontSize: 16 }}
                            >
                                {language === "hi" ? "और देखें >" : "Show More >"}
                            </Text>
                        </TouchableOpacity>

                    </View>

                </View>
            </Modal>
        </>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        position: "absolute",
        bottom: 65,
        right: 20,
        width: 80,
        height: 60,
        justifyContent: "center",
        alignItems: "center",
    },
    floatingButton: {
        width: 80,
        height: 70,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        elevation: 6,
    },
    boltIcon: {
        position: "absolute",
        top: -15,
        left: -8,
    },
    modalContainer: {
        position: "absolute",
        top: "15%",
        alignSelf: "center",
        width: "95%",
        borderRadius: 20,
        padding: 10,
        justifyContent: "space-between",
    },
    moreText: {
        textAlign: "left",
        fontSize: 15,
        fontWeight: "600",
    },
    postButton: {
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: "center",

    },
});

export default FloatingAddBolt;
