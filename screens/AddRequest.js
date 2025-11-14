import { useEffect, useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeContext } from '../context/ThemeContext';
import { LanguageContext } from '../context/LanguageContext';
import { LocationsContext } from '../context/LocationsContext';
import getAddRequestStyles from './styles/AddRequest.styles';
import LocationFixer from './components/LocationFixer';

export default function AddRequest({ route, navigation }) {
  const { desc, srt } = route.params;
  const { theme } = useContext(ThemeContext);
  const { language } = useContext(LanguageContext);
  const { locations, setCurrentLocation } = useContext(LocationsContext);
  const styles = getAddRequestStyles(theme);

  const [selectedRequestType, setSelectedRequestType] = useState(srt);
  const [addLocationModalVisible, setAddLocationModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState(desc || '');
  const [locationEntered, setLocationEntered] = useState(false);
  const [allLocations, setAllLocations] = useState(locations);
  const [minutes, setMinutes] = useState('1');
  const [hours, setHours] = useState('0');
  const [days, setDays] = useState('0');

  const requestTypes = language === 'hi' ? ['मुझे चाहिए', 'मैं दे रहा हूँ'] : ['I Need', 'I Offer'];

  const handleSave = () => {
    const requestData = {
      title,
      description,
      requestType: selectedRequestType,
      selectedLocations,
      expiry: { minutes, hours, days },
    };

    Alert.alert(
      language === 'hi' ? 'अनुरोध साझा किया गया' : 'Request Shared',
      language === 'hi'
        ? 'आपका अनुरोध साझा किया गया है'
        : 'Your request has been shared',
      [
        {
          text: language === 'hi' ? 'ठीक है' : 'OK',
          onPress: () => navigation.goBack(),
        },
      ],
      { cancelable: false }
    );

  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 110 }}
        showsVerticalScrollIndicator={false}
      >

        <View style={{ flexDirection: 'row', width: '100%' }}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{ width: '10%' }}
          >
            <Ionicons name="arrow-back" size={26} color={theme.text} />
          </TouchableOpacity>
          {/* Heading */}
          <Text style={{ flex: 1, marginRight: '10%', textAlign: 'center', color: theme.text, fontSize: 18 }}> {language === 'hi' ? 'बोल्ट जोड़ें' : 'Add Bolt'}</Text>
        </View>




        {/* 🏷️ Title */}
        <Text style={styles.label}>{language === 'hi' ? 'शीर्षक' : 'Title'} ({title.length}/40)</Text>
        <TextInput
          style={[styles.input, { height: 40 }]}
          placeholder={language === 'hi' ? 'संक्षिप्त शीर्षक (अधिकतम 40 अक्षर)' : 'Short title (max 40 chars)'}
          placeholderTextColor={theme.secondaryText}
          value={title}
          maxLength={40}
          onChangeText={setTitle}
        />

        {/* 📝 Description */}
        <Text style={styles.label}>{language === 'hi' ? 'विवरण' : 'Description'}</Text>
        <View style={{ position: 'relative' }}>
          <TextInput
            style={[styles.input, { paddingBottom: 30 }]}
            placeholder={language === 'hi' ? 'अपनी अनुरोध का विवरण दर्ज करें...' : 'Enter your request details...'}
            placeholderTextColor={theme.secondaryText}
            value={description}
            onChangeText={setDescription}
            multiline
          />
          <View style={{ position: 'absolute', right: 10, bottom: 5, flexDirection: 'row' }}>
            <TouchableOpacity onPress={() => Alert.alert('Voice Input', 'Start speaking...')}>
              <Ionicons name="mic-outline" size={22} color={theme.accent} style={{ marginRight: 12 }} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert('Magic Retouch', 'AI rewriting your text...')}>
              <Ionicons name="sparkles-outline" size={22} color={theme.accent} />
            </TouchableOpacity>
          </View>
        </View>

        {/* 🔘 Request Type */}
        <Text style={styles.label}>{language === 'hi' ? 'बोल्ट का प्रकार' : 'Bolt Type'}</Text>
        <View style={styles.row}>
          {requestTypes.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setSelectedRequestType(item)}
              style={[styles.chip, selectedRequestType === item && styles.chipSelected]}
            >
              <Text style={[styles.chipText, selectedRequestType === item && styles.chipTextSelected]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ⏰ Request Expiry */}
        <View style={[styles.row, { alignItems: 'center', flexWrap: 'wrap' }]}>
          <Text style={styles.label}>{language === 'hi' ? 'बोल्ट समाप्ति सेट करें:' : 'Set Bolt Expiry:'}</Text>
          {[{ label: language === 'hi' ? 'मिनट' : 'Minute', value: minutes, set: setMinutes, max: 60 },
          { label: language === 'hi' ? 'घंटे' : 'Hours', value: hours, set: setHours, max: 24 },
          { label: language === 'hi' ? 'दिन' : 'Days', value: days, set: setDays, max: 366 }].map(({ label, value, set, max }) => (
            <View key={label} style={styles.expiryInputBox}>
              <Text style={[styles.expiryLabel, { fontWeight: 800 }]}>{label}</Text>
              <TextInput
                style={[
                  styles.expiryInput,
                  { color: theme.text, borderColor: theme.border },
                ]}
                placeholder={`0–${max}`}
                placeholderTextColor={theme.secondaryText}
                keyboardType="numeric"
                maxLength={3}
                value={value}
                onChangeText={(val) => set(Math.min(Number(val) || 0, max).toString())}
              />
              <Text style={styles.expiryHint}>(0–{max})</Text>
            </View>
          ))}
        </View>

          {/**Add location button */}
        <TouchableOpacity
          onPress={() => setAddLocationModalVisible(true)}
          style={{
            width: "30%",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 6,
            backgroundColor: theme.accent,
            padding: 5,
            marginVertical: 10,
          }}
        >
          <Ionicons name="add" size={16} color="#fff" />
          <Text style={{ fontWeight: "800", color: "#FFF", fontSize: 12 }}>
            {language === "hi" ? "लोकेशन जोड़ें" : "Add Locations"}
          </Text>
        </TouchableOpacity>

        {/*Location Related code*/}
        <LocationFixer
          theme={theme}
          language={language}
          locationEntered={locationEntered}
          setLocationEntered={setLocationEntered}
          locations={locations}
          setCurrentLocation={setCurrentLocation}
          allLocations={allLocations}
          setAllLocations={setAllLocations}
          addLocationModalVisible={addLocationModalVisible}
          setAddLocationModalVisible={setAddLocationModalVisible}
        />

      </ScrollView>

      {/* Fixed Bottom Buttons */}
      {description.length > 0 && title.length > 0 && locationEntered && (
        <View style={[styles.bottomButtonsContainer]}>
          <TouchableOpacity
            style={[styles.actionButton, { borderColor: theme.accent, borderWidth: 1 }]}
            onPress={() => {
              setTitle('');
              setDescription('');
              setSelectedRequestType('I Need');
              setLocationEntered(false);
              setAllLocations(locations);
            }}
          >
            <Text style={[styles.actionButtonText, { color: theme.accent }]}>{language === 'hi' ? 'सब साफ करें' : 'Clear All'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.saveButton]}
            onPress={handleSave}
          >
            <Text style={styles.actionButtonText}>{language === 'hi' ? "बोल्ट पोस्ट करें" : "Post Bolt"}</Text>
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}
