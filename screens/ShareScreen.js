import { useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Clipboard,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { LanguageContext } from "../context/LanguageContext";

const ShareScreen = () => {
  const { language } = useContext(LanguageContext);
  const navigation = useNavigation();

  const shareLink = "https://yourapp.com/post/12345";
  const t = (en, hi) => (language === "hi" ? hi : en);

  const handleCopy = async () => {
    await Clipboard.setString(shareLink);
  };

  const openLink = (url) => Linking.openURL(url);

  const colors = {
    whatsapp: "#25D366",
    instagram: "#F56040",
    telegram: "#0088cc",
    facebook: "#4267B2",
    snapchat: "#FFFC00",
    copy: "#8E44AD",
  };

  return (
    <View style={[styles.container]}>
      {/* ✅ Status Bar Light for Dark Background */}
      <StatusBar backgroundColor="#1E1E22" barStyle="light-content" />

      <View style={{ flexDirection: "row", width: "100%", marginBottom: 40 }}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ width: "10%" }}
        >
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>

        {/* Heading */}
        <Text
          style={{
            flex: 1,
            marginRight: "10%",
            textAlign: "center",
            color: "#fff",
            fontSize: 18,
          }}
        >
          {t("Share AidBolt", "AidBolt शेयर करें")}
        </Text>
      </View>

      {/* Share Buttons */}
      <View style={styles.buttonContainer}>
        <ShareButton
          color={colors.whatsapp}
          icon="logo-whatsapp"
          label={t("WhatsApp", "व्हाट्सएप")}
          onPress={() =>
            openLink(
              `https://api.whatsapp.com/send?text=${encodeURIComponent(shareLink)}`
            )
          }
        />
        <ShareButton
          color={colors.instagram}
          icon="logo-instagram"
          label={t("Instagram", "इंस्टाग्राम")}
          onPress={() => openLink("https://www.instagram.com/")}
        />
        <ShareButton
          color={colors.telegram}
          icon="send"
          label={t("Telegram", "टेलीग्राम")}
          onPress={() =>
            openLink(`https://t.me/share/url?url=${encodeURIComponent(shareLink)}`)
          }
        />
        <ShareButton
          color={colors.facebook}
          icon="logo-facebook"
          label={t("Facebook", "फेसबुक")}
          onPress={() =>
            openLink(
              `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                shareLink
              )}`
            )
          }
        />
        <ShareButton
          color={colors.snapchat}
          icon="logo-snapchat"
          label={t("Snapchat", "स्नैपचैट")}
          onPress={() => openLink("https://www.snapchat.com/")}
        />
      </View>

      {/* Link Section */}
      <View style={styles.linkContainer}>
        <Text style={styles.linkText}>{shareLink}</Text>

        <TouchableOpacity style={styles.copyBtn} onPress={handleCopy}>
          <Ionicons name="copy-outline" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const ShareButton = ({ color, icon, label, onPress, textColor = "#ffffffff" }) => (
  color = "#1E1E22",
  <TouchableOpacity
    style={[
      styles.button,
      { backgroundColor: color, borderRadius: 10, borderWidth: 1, borderColor: "#ffffffff" },
    ]}
    onPress={onPress}
  >
    <Ionicons name={icon} size={22} color={textColor} />
    <Text style={[styles.text, { color: textColor }]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E1E22",
    paddingHorizontal: 10,
    paddingTop: 40,
  },
  buttonContainer: {
    alignItems: "center",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    width: "85%",
    paddingVertical: 12,
    borderRadius: 10,
    marginVertical: 6,
    justifyContent: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
  linkContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#3a3a43ff",
    padding: 10,
    borderRadius: 15,
    marginTop: 25,
  },
  linkText: {
    flex: 1,
    color: "#e0e0e0ff",
    fontSize: 14,
  },
  copyBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginLeft: 10,
  },
});

export default ShareScreen;
