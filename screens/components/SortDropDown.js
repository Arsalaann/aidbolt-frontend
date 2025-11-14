import { View, Text, TouchableOpacity, StyleSheet,Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SortDropdown({
  theme,
  language,
  visible,
  options,
  selected,
  order,
  onSelect,
  onToggleOrder,
}) {
  if (!visible) return null;

  return (
    
    <View style={[styles.dropdownContainer, { backgroundColor: theme.card, borderColor: theme.surface }]}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600' }}>
          {language === 'hi' ? 'सॉर्ट करें:' : 'Sort By:'}
        </Text>
        <TouchableOpacity onPress={onToggleOrder} style={{ padding: 5 }}>
          <Ionicons
            name={order === 'desc' ? 'arrow-down-outline' : 'arrow-up-outline'}
            size={20}
            color={theme.accent}
          />
        </TouchableOpacity>
      </View>

      {/* Options */}
      {options.map((opt) => (
        <TouchableOpacity
          key={opt.key}
          onPress={() => onSelect(opt.key)}
          style={styles.option}
        >
          <Text style={{ color: theme.text, fontSize: 16,fontWeight:500 }}>
            {language === 'hi' ? opt.hi : opt.en}
          </Text>
          {selected === opt.key && (
            <Ionicons name="checkmark" size={20} color={theme.accent} />
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  dropdownContainer: {
    position: 'absolute',
    top: 45, // adjust depending on your top bar
    right: 0,
    width: 200,
    borderRadius: 8,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
    zIndex: 100,
    paddingVertical: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 5,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    
  },
});
