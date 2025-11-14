import { useState, useEffect } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    TextInput,
    FlatList,
    Alert,
    Linking,
    StyleSheet,
    ScrollView,
    Switch,
} from "react-native";
import * as Location from "expo-location";
import getAddRequestStyles from "../styles/AddRequest.styles";
import Slider from "@react-native-community/slider";
import { Ionicons } from "@expo/vector-icons";

/* ────────────────────────────────
   📍 Subcomponents
──────────────────────────────── */

/** Location Row */
const LocationItem = ({ loc, color, onPress, onRemove, theme }) => (
    <View
        style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.border,
            borderRadius: 6,
            marginVertical: 2,
            paddingHorizontal: 8,
        }}
    >
        <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={{ flex: 1 }}>
            <Text
                style={[styles1.locationText, { color }]}
                numberOfLines={1}
                ellipsizeMode="tail"
            >
                <Ionicons name="location-outline" size={16} color={color} />{" "}
                {loc.name || loc}
            </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onRemove} style={{ padding: 4, marginLeft: 6 }}>
            <Ionicons name="remove" size={18} color={theme.danger} />
        </TouchableOpacity>
    </View>
);

/** Button to use current location */
const UseCurrentLocationButton = ({ onPress, theme, language }) => (
    <TouchableOpacity onPress={onPress}>
        <Text
            style={{
                color: theme.accent,
                padding: 6,
                borderWidth: 1,
                borderColor: theme.border,
                borderRadius: 6,
                textAlign: "center",
                marginBottom: 4,
            }}
            numberOfLines={1}
            ellipsizeMode="tail"
        >
            {language === "hi" ? "वर्तमान स्थान उपयोग करें" : "Use Current Location"}
        </Text>
    </TouchableOpacity>
);

/** Location List */
export const LocationList = ({
    allLocations,
    theme,
    language,
    setViewFullLocation,
    setAllLocations,
    handleUseCurrentLocationPress,
}) => (
    <View
        style={{
            position: "relative",
            borderRadius: 10,
            borderWidth: 1,
            borderColor: theme.border,
            backgroundColor: theme.card,
            paddingHorizontal:3,
            maxHeight:120,
            marginBottom:10,
        }}
    >
        <ScrollView
            nestedScrollEnabled
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingVertical: 2 }}
        >
            {/* Current location or Use Current button */}
            {!allLocations[0]?.name ? (
                <UseCurrentLocationButton
                    onPress={handleUseCurrentLocationPress}
                    theme={theme}
                    language={language}
                />
            ) : (
                <LocationItem
                    loc={allLocations[0]}
                    color={theme.text}
                    theme={theme}
                    onPress={() => setViewFullLocation(allLocations[0])}
                    onRemove={() =>
                        setAllLocations((prev) => {
                            if (prev.length === 0) return prev;
                            const updated = [...prev];
                            updated[0] = { ...updated[0], name: "" };
                            return updated;
                        })
                    }
                />
            )}

            {/* Other locations */}
            {allLocations.slice(1).map((loc, index) => (
                <LocationItem
                    key={index.toString()}
                    loc={loc}
                    color={theme.secondaryText}
                    theme={theme}
                    onPress={() => setViewFullLocation(loc)}
                    onRemove={() =>
                        setAllLocations((prev) =>
                            prev.filter((item) => item.name !== loc.name)
                        )
                    }
                />
            ))}
        </ScrollView>

        {/* badge: show when > 3 locations */}
        {allLocations.length > 3 && (
            <View
                style={{
                    position: "absolute",
                    right: 0,
                    top: -10,
                    backgroundColor: theme.accent,
                    borderRadius: 12,
                    paddingHorizontal: 8,
                    paddingVertical: 3,
                    borderWidth: 1,
                    borderColor: theme.border,
                    shadowColor: theme.shadow,
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.3,
                    shadowRadius: 3,
                    elevation: 4,
                    zIndex: 100,
                }}
            >
                <Text style={{ color: "#fff", fontWeight: "700", fontSize: 12 }}>
                    {allLocations.length}
                </Text>
            </View>
        )}
    </View>
);

/** Add Location Modal */
const AddLocationModal = ({
    visible,
    theme,
    language,
    tempLocation,
    setTempLocation,
    suggestions,
    setSuggestions,
    fetchSuggestions,
    showRange,
    setShowRange,
    enableRange,
    setEnableRange,
    range,
    setRange,
    handleAddLocation,
    handleCloseAddLocationModel,
    errorMessage,
    setErrorMessage,
}) => (
    <Modal
        visible={visible}
        statusBarTranslucent
        transparent
        animationType="slide"
        onRequestClose={handleCloseAddLocationModel}
    >
        <View
            style={{
                flex: 1,
                backgroundColor: "rgba(0,0,0,0.5)",
                justifyContent: "flex-start",
                alignItems: "center",
                paddingTop: 150,
            }}
        >
            <View
                style={{
                    backgroundColor: theme.surface,
                    width: "90%",
                    borderRadius: 12,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: "#a6a4afff",
                }}
            >
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <Text style={{ color: theme.text, fontSize: 18, fontWeight: "600" }}>
                        {language === "hi" ? "स्थान चुनें" : "Select Location"}
                    </Text>
                    <TouchableOpacity onPress={handleCloseAddLocationModel}>
                        <Ionicons name="close" size={22} color={theme.text} />
                    </TouchableOpacity>
                </View>

                {/* Search Input */}
                <View style={{ position: "relative", marginTop: 10 }}>
                    <TextInput
                        style={{
                            borderColor: theme.border,
                            borderWidth: 1,
                            borderRadius: 10,
                            backgroundColor: theme.card,
                            color: theme.text,
                            padding:10,
                            paddingBottom: 30,
                        }}
                        placeholder={
                            language === "hi"
                                ? "स्थान टाइप करना शुरू करें..."
                                : "Start typing location..."
                        }
                        placeholderTextColor={theme.secondaryText}
                        value={tempLocation}
                        onChangeText={(text) => {
                            setTempLocation(text);
                            fetchSuggestions(text);
                        }}
                        onFocus={() => {
                            setErrorMessage("");
                            setShowRange(false);
                        }}
                        multiline
                    />
                    {tempLocation.length > 0 && (
                        <TouchableOpacity
                            onPress={() => {
                                setTempLocation("");
                                setSuggestions([]);
                                setErrorMessage("");
                                setRange(null);
                                setShowRange(false);
                            }}
                            style={{
                                position: "absolute",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "flex-end",
                                left: 0,
                                bottom: 0,
                                width: "100%",
                                paddingHorizontal: 6,
                                paddingBottom: 5,
                            }}
                        >
                            <Text
                                style={{ color: theme.danger, fontWeight: 600, fontSize: 12 }}
                            >
                                {errorMessage}
                            </Text>
                            <Text
                                style={{
                                    color: theme.card,
                                    backgroundColor: theme.secondaryText,
                                    fontWeight: "800",
                                    fontSize: 10,
                                    padding: 7,
                                    borderRadius: 8,
                                    paddingVertical: 4,
                                }}
                            >
                                Clear
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* Suggestions List */}
                {!showRange && (
                    <FlatList
                        data={suggestions}
                        keyExtractor={(item) => item.place_id.toString()}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                onPress={() => {
                                    setTempLocation(item.display_name);
                                    setShowRange(true);
                                }}
                                style={{
                                    paddingVertical: 10,
                                    borderBottomWidth: 0.5,
                                    borderColor: theme.border,
                                }}
                            >
                                <Text numberOfLines={1} style={{ color: theme.text }}>
                                    {item.display_name}
                                </Text>
                            </TouchableOpacity>
                        )}
                        style={{ maxHeight: 200, marginTop: 10 }}
                    />
                )}

                {/* Range Section */}
                {showRange && (
                    <View>
                        <View
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "space-between",
                            }}
                        >
                            <Text style={{ color: theme.text, fontWeight: 700 }}>
                                {language === "hi" ? "सीमा सक्रिय करें" : "Enable Range"}
                            </Text>
                            <Switch
                                value={enableRange}
                                onValueChange={setEnableRange}
                                thumbColor={enableRange ? theme.accent : theme.secondaryText}
                            />
                        </View>

                        {enableRange && (
                            <View
                                style={{
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <Slider
                                    style={{ width: "90%" }}
                                    minimumValue={0}
                                    maximumValue={100}
                                    step={1}
                                    value={range}
                                    onValueChange={setRange}
                                    minimumTrackTintColor={theme.accent}
                                    maximumTrackTintColor={theme.secondaryText}
                                    thumbTintColor={theme.accent}
                                />
                                <Text
                                    style={{
                                        color: theme.secondaryText,
                                        textAlign: "center",
                                        fontSize: 12,
                                        fontWeight: 700,
                                    }}
                                >
                                    {`${Math.round(range)} ${language === "hi" ? "(किमी)" : "(km)"
                                        }`}
                                </Text>
                            </View>
                        )}

                        <TouchableOpacity
                            onPress={handleAddLocation}
                            style={{
                                backgroundColor: theme.accent,
                                borderRadius: 8,
                                marginTop: 10,
                                paddingVertical: 10,
                                alignItems: "center",
                            }}
                        >
                            <Text style={{ color: "#fff", fontWeight: "700" }}>
                                {language === "hi" ? "स्थान जोड़ें" : "Add Location"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </View>
    </Modal>
);

/** Full Location Details Modal */
const FullLocationModal = ({ visible, onClose, theme, language, location }) => (
    <Modal
        visible={!!visible}
        transparent
        animationType="fade"
        onRequestClose={onClose}
        statusBarTranslucent
    >
        <TouchableOpacity
            onPress={onClose}
            style={{
                flex: 1,
                backgroundColor: "rgba(0,0,0,0.5)",
                alignItems: "center",
                paddingTop: 400,
                zIndex: 999
            }}
            activeOpacity={1}
        >
            <View
                style={{
                    backgroundColor: theme.surface,
                    width: "90%",
                    borderRadius: 12,
                    padding: 8,
                    borderWidth: 1,
                    borderColor: "#a6a4afff",
                }}
            >
                <Text style={{ color: theme.text, fontSize: 16, fontWeight: "700" }}>
                    {location?.name || location}
                </Text>

                {location?.range !== null && location?.range !== undefined && (
                    <Text
                        style={{
                            color: theme.secondaryText,
                            fontSize: 14,
                            marginTop: 10,
                        }}
                    >
                        {language === "hi"
                            ? `सीमा: ${location.range} किमी`
                            : `Range: ${location.range} km`}
                    </Text>
                )}
            </View>
        </TouchableOpacity>
    </Modal>
);

/* ────────────────────────────────
   🌍 Main Component
──────────────────────────────── */
export default function LocationFixer(props) {
    const {
        theme,
        language,
        setLocationEntered,
        locations,
        setCurrentLocation,
        allLocations,
        setAllLocations,
        addLocationModalVisible,
        setAddLocationModalVisible,
        showLocations = true
    } = props;


    const [tempLocation, setTempLocation] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [hasLocationPermission, setHasLocationPermission] = useState(false);
    const [viewFullLocation, setViewFullLocation] = useState(null);
    const [showRange, setShowRange] = useState(false);
    const [range, setRange] = useState(null);
    const [enableRange, setEnableRange] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const styles = getAddRequestStyles(theme);

    useEffect(() => {
        (async () => {
            const { status } = await Location.getForegroundPermissionsAsync();
            setHasLocationPermission(status === "granted");
        })();
    }, []);

    useEffect(() => {
        setAllLocations(locations);
    }, []);

    useEffect(() => {
        const hasValidLocation = allLocations.some(
            (loc) => loc && loc.name && loc.name.trim() !== ""
        );
        setLocationEntered(hasValidLocation);
    }, [allLocations]);

    const fetchSuggestions = async (query) => {
        if (query.length < 3) return setSuggestions([]);
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
                    query
                )}&addressdetails=1&limit=5`,
                { headers: { Accept: "application/json", "User-Agent": "WeAngel/1.0" } }
            );
            const text = await response.text();
            if (text.trim().startsWith("<")) return setSuggestions([]);
            setSuggestions(JSON.parse(text));
        } catch (error) {
            console.error("Error fetching location suggestions:", error);
        }
    };

    const handleUseCurrentLocationPress = async () => {
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") {
                return Alert.alert(
                    language === "hi"
                        ? "स्थान अनुमति आवश्यक"
                        : "Location Permission Needed",
                    language === "hi"
                        ? "वर्तमान स्थान का उपयोग करने के लिए कृपया अपने फोन की सेटिंग्स में जाकर स्थान की अनुमति सक्षम करें।"
                        : "Please enable location access in your phone settings to use current location",
                    [
                        { text: language === "hi" ? "रद्द करें" : "Cancel", style: "cancel" },
                        {
                            text:
                                language === "hi" ? "सेटिंग खोलें" : "Open Settings",
                            onPress: () => Linking.openSettings(),
                        },
                    ]
                );
            }

            const loc = await Location.getCurrentPositionAsync({});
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
                    .join(", ");

                setCurrentLocation(fullAddress);
                setAllLocations((prev) => {
                    const updated = [...prev];
                    updated[0] = { ...updated[0], name: fullAddress };
                    return updated;
                });
                setHasLocationPermission(true);
            }
        } catch (err) {
            console.log("Error fetching location:", err);
        }
    };

    const handleCloseAddLocationModel = () => {
        setSuggestions([]);
        setTempLocation("");
        setAddLocationModalVisible(false);
        setShowRange(false);
        setEnableRange(false);
        setRange(null);
        setErrorMessage("");
    };

    const handleAddLocation = () => {
        const newLocation = String(tempLocation).trim();
        const alreadyExists = allLocations.some(
            (loc) => loc.name.toLowerCase() === newLocation.toLowerCase()
        );
        if (alreadyExists) {
            setErrorMessage("Selected Location Already Exists");
            return;
        }
        setAllLocations((prev) => [...prev, { name: newLocation, range }]);
        handleCloseAddLocationModel();
    };

    return (
        <>
            {/* Add Location Button */}
            <View style={{ margin: 0 }}>
                {/* List of Locations */}
                {showLocations &&
                    <LocationList
                        allLocations={allLocations}
                        theme={theme}
                        language={language}
                        setViewFullLocation={setViewFullLocation}
                        setAllLocations={setAllLocations}
                        handleUseCurrentLocationPress={handleUseCurrentLocationPress}
                    />
                }
            </View>

            {/* Modals */}
            <AddLocationModal
                visible={addLocationModalVisible}
                theme={theme}
                language={language}
                tempLocation={tempLocation}
                setTempLocation={setTempLocation}
                suggestions={suggestions}
                setSuggestions={setSuggestions}
                fetchSuggestions={fetchSuggestions}
                showRange={showRange}
                setShowRange={setShowRange}
                enableRange={enableRange}
                setEnableRange={setEnableRange}
                range={range}
                setRange={setRange}
                handleAddLocation={handleAddLocation}
                handleCloseAddLocationModel={handleCloseAddLocationModel}
                errorMessage={errorMessage}
                setErrorMessage={setErrorMessage}
            />

            <FullLocationModal
                visible={viewFullLocation}
                onClose={() => setViewFullLocation(null)}
                theme={theme}
                language={language}
                location={viewFullLocation}
            />
        </>
    );
}

const styles1 = StyleSheet.create({
    locationText: {
        borderRadius: 7,
        padding: 5,
        marginVertical: 3,
    },
});
