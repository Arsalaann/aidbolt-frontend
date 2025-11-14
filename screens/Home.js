import { useContext, useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as NavigationBar from 'expo-navigation-bar';
import * as Location from 'expo-location';
import getHomeStyles from './styles/Home.styles.js';
import Card from './components/Card.js';
import FloatingAddBolt from './components/FloatingAddBolt.js';
import ProfileModal from './components/ProfileModal.js';
import { ThemeContext } from '../context/ThemeContext.js';
import { LanguageContext } from '../context/LanguageContext.js';
import { LocationsContext } from '../context/LocationsContext.js';
import AnimatedPlaceholder from './components/AnimatedPlaceholder.js';
import SortDropdown from './components/SortDropDown.js';
import LocationFixer, { LocationList } from './components/LocationFixer.js';




export default function Home({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const { language } = useContext(LanguageContext);
  const { locations, setCurrentLocation, setLocations } = useContext(LocationsContext);
  const styles = getHomeStyles(theme);

  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('Requests');
  const [profileVisible, setProfileVisible] = useState(false);
  const [sortVisible, setSortVisible] = useState(false);
  const [selectedSort, setSelectedSort] = useState('distance');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showLocations, setShowLocations] = useState(false);
  const [viewFullLocation, setViewFullLocation] = useState(null);
  const [addLocationModalVisible, setAddLocationModalVisible] = useState(false);
  const [dummyLocationEntered, setDummyLocationEntered] = useState(false);



  const sortOptions = [
    { key: 'distance', en: 'Distance', hi: 'दूरी' },
    { key: 'uploaded', en: 'Uploaded Time', hi: 'अपलोड समय' },
    { key: 'remaining', en: 'Bolt Expiry Time', hi: 'बोल्ट समाप्ति समय' }
  ];


  const locationWatcher = useRef(null);

  const tabs = {
    Requests: language === 'hi' ? 'अनुरोध' : 'Requests',
    Offerings: language === 'hi' ? 'सहायताएँ' : 'Offerings',
  };

  useEffect(() => {
    NavigationBar.setVisibilityAsync('hidden');
    requestLocationPermission();
  }, []);


  useEffect(() => {
    (async () => {
      locationWatcher.current = await requestLocationPermission(setCurrentLocation);
    })();

    return () => {
      if (locationWatcher.current) {
        locationWatcher.current.remove();
      }
    };
  }, []);

  const requestLocationPermission = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      // Alert.alert(
      //   language === 'hi' ? 'अनुमति अस्वीकृत' : 'Permission Denied',
      //   language === 'hi'
      //     ? 'आगे बढ़ने के लिए हमें आपकी लोकेशन अनुमति की आवश्यकता है।'
      //     : 'We need your location permission to continue.',
      //   [
      //     {
      //       text: language === 'hi' ? 'रद्द करें' : 'Cancel',
      //       style: 'cancel',
      //       onPress: async () => {
      //         await NavigationBar.setVisibilityAsync('hidden');
      //       },
      //     },
      //     {
      //       text: language === 'hi' ? 'सेटिंग खोलें' : 'Open Settings',
      //       onPress: async () => {
      //         await Linking.openSettings();
      //         await NavigationBar.setVisibilityAsync('hidden');
      //       },
      //     },
      //   ]
      // );
      NavigationBar.setVisibilityAsync('hidden');
      return;
    }

    const subscription = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 60000,
        distanceInterval: 50,
      },
      async (loc) => {
        try {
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
            setCurrentLocation(fullAddress);
          } else {
            setCurrentLocation(language === 'hi' ? 'अज्ञात स्थान' : 'Unknown Location');
          }
        } catch (err) {
          console.log('Error fetching address:', err);
          setCurrentLocation(language === 'hi' ? 'स्थान प्राप्त करने में त्रुटि' : 'Error getting location');
        }
      }
    );

    return subscription;
  };

  return (
    <View style={styles.container}>

      {/* Profile Modal */}
      <ProfileModal
        visible={profileVisible}
        onClose={() => setProfileVisible(false)}
        theme={theme}
        navigation={navigation}
      />



      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => setProfileVisible(true)}
        >
          <Ionicons name="person-outline" size={18} color={theme.accent} />
        </TouchableOpacity>

        {/* Centered Title */}
        <Text style={styles.appTitle}>AidBolt</Text>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() =>
              alert(language === 'hi' ? 'कोई नई सूचना नहीं!' : 'No new notifications!')
            }
            style={[styles.chatButton, { marginRight: 10 }]}
          >
            <Ionicons name="notifications-outline" size={32} color={theme.accent} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              alert(language === 'hi' ? 'संदेश जल्द ही आ रहे हैं!' : 'Messages coming soon!')
            }
            style={styles.chatButton}
          >
            <Ionicons name="chatbubble-ellipses-outline" size={32} color={theme.accent} />
          </TouchableOpacity>
        </View>
      </View>





      {/* Search Bar */}
      <View style={[styles.searchFilterContainer, { alignItems: 'center' }]}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            flex: 1,
            backgroundColor: theme.card,
            borderRadius: 10,
            paddingHorizontal: 12,
            borderWidth: 1,
            borderColor: theme.border,
            height: 45,
            overflow: 'hidden'
          }}
        >
          <Ionicons
            name="search-outline"
            size={22}
            color={theme.secondaryText}
            style={{ marginRight: 8 }}
          />

          {/* Animated Placeholder */}
          <AnimatedPlaceholder
            language={language}
            theme={theme}
            value={searchText}
            onChangeText={setSearchText}
            style={styles.searchInput}
          />
        </View>
      </View>

      {/* Tabs */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginHorizontal: 10,
        }}
      >
        {/* Tabs Section */}
        <View style={[styles.toggleContainer, { flex: 1, flexDirection: 'row', gap: 10, marginBottom: 0 }]}>
          {Object.keys(tabs).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.toggleButton,
                activeTab === tab && styles.activeToggle,
                { marginLeft: 0 },
              ]}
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

        <TouchableOpacity
          onPress={() => setSortVisible(!sortVisible)}
          style={{ marginLeft: 10 }}
        >
          <Ionicons name="swap-vertical-outline" size={24} color={theme.accent} />
        </TouchableOpacity>

        {/* Kebab-style dropdown */}
        <SortDropdown
          visible={sortVisible}
          setVisible={setSortVisible}
          theme={theme}
          language={language}
          options={sortOptions}
          selected={selectedSort}
          order={sortOrder}
          onSelect={(key) => {
            setSelectedSort(key);
            setSortVisible(false); // close menu after selection
          }}
          onToggleOrder={() => setSortOrder(order => order === 'desc' ? 'asc' : 'desc')}
        />
      </View>

      {sortVisible &&
        <TouchableOpacity
          style={{ position: 'absolute', width: '100%', height: '200%', zIndex: 99 }}
          activeOpacity={1}
          onPress={() => setSortVisible(false)}
        >
        </TouchableOpacity>
      }

      {/* Add Locations */}

      <View style={{ flexDirection: 'column', marginHorizontal: 10, }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 10,
            justifyContent: 'space-between',
          }}
        >
          <View style={{ width: '60%', flexDirection: 'row' }}>
            <Ionicons name="location-outline" size={16} color={theme.secondaryText} style={{ marginRight: 4 }} />
            <Text style={{ color: theme.text }} numberOfLines={1} ellipsizeMode="tail">
              {locations[0].name ? locations[0].name : language === 'hi' ? 'वर्तमान स्थान का उपयोग नहीं किया गया' : 'Current location not used'}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', gap: 5 }}>
            <TouchableOpacity
              onPress={() => setShowLocations(prev => !prev)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderRadius: 6,
                backgroundColor: theme.accent,
                padding: 5,
              }}
            >
              <Ionicons
                name={showLocations ? "chevron-up" : "chevron-down"}
                size={16}
                color="#fff"
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setAddLocationModalVisible(true)} style={{ flexDirection: 'row', alignItems: 'center', borderRadius: 6, backgroundColor: theme.accent, padding: 5 }}>
              <Ionicons name="add" size={16} color='#fff' />
              <Text style={{ fontWeight: 800, color: '#FFF', fontSize: 12 }}>{language === 'hi' ? 'और लोकेशन जोड़ें' : 'Add Locations'}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <LocationFixer
          theme={theme}
          language={language}
          setLocationEntered={setDummyLocationEntered}
          locations={locations}
          setCurrentLocation={setCurrentLocation}
          allLocations={locations}
          setAllLocations={setLocations}
          addLocationModalVisible={addLocationModalVisible}
          setAddLocationModalVisible={setAddLocationModalVisible}
          showLocations={showLocations}
        />
      </View>



      {/* Request Cards */}
      <Card searchText={searchText} activeTab={activeTab} />

      {/* ➕ Floating Add */}
      <FloatingAddBolt theme={theme} language={language} locations={locations} setCurrentLocation={setCurrentLocation} />


    </View>
  );
}
