import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function ContactActions({ onReportPress, theme, language, userId }) {
  const navigation = useNavigation();

  const handleTalkPress = () => {
    navigation.navigate("Chat", { userId }); // 👈 Navigate to Chat screen
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
        gap: 6,
        paddingHorizontal: 10,
      }}
    >
      {/* 🗨️ Talk / Chat Button */}
      <TouchableOpacity
        
        style={{
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: theme.card,
          borderWidth: 1,
          borderColor: theme.secondaryText,
          borderRadius: 10,
          paddingVertical: 8,
        }}
      >
        <Ionicons
          name="call-outline"
          size={20}
          color={theme.secondaryText}
          style={{ marginRight: 6 }}
        />
        <Text style={{ color: theme.secondaryText, fontWeight: '700', fontSize: 14 }}>
          {language === 'hi' ? 'बात करें' : 'Talk'}
        </Text>
      </TouchableOpacity>

      {/* ⚠️ Report Button */}
      <TouchableOpacity
        onPress={onReportPress}
        style={{
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: theme.card,
          borderWidth: 1,
          borderColor: theme.border,
          borderRadius: 10,
          paddingVertical: 8,
        }}
      >
        <Ionicons
          name="alert-circle-outline"
          size={20}
          color={theme.secondaryText}
          style={{ marginRight: 6 }}
        />
        <Text style={{ color: theme.secondaryText, fontWeight: '700', fontSize: 14 }}>
          {language === 'hi' ? 'शिकायत' : 'Report'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
