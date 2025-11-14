import { StyleSheet } from 'react-native';

export default function getAddRequestStyles(theme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      padding: 10,
      paddingTop: 40,
      backgroundColor: theme.background,
    },

    label: {
      fontSize: 15,
      fontWeight: '700',
      marginVertical:10,
      color: theme.text,
    },

    input: {
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.card,
      borderRadius: 10,
      padding: 8,
      fontSize: 15,
      maxHeight: 120,
      textAlignVertical: 'top',
      color: theme.text,
    },

    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 10,
      gap:10
    },

    // 🔘 Base chip style
    chip: {
      flex: 1,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 12,
      paddingVertical: 12,
      backgroundColor: theme.card,
    },

    // 🎨 Selected chip
    chipSelected: {
      backgroundColor: theme.toggleActive,
      borderColor: theme.accent,
    },

    chipText: {
      color: theme.text,
      fontWeight: '600',
      fontSize: 16,
    },

    chipTextSelected: {
      color: theme.accent,
      fontWeight: '800',
      letterSpacing: 0.5,
    },

    suggestionItem: {
      padding: 12,
      borderRadius: 10,
      borderWidth: 1,
      marginBottom: 6,
      shadowColor: theme.shadow,
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },

    checkboxRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    currentLocationText: {
      fontWeight: '600',
      fontSize: 15,
    },

    expiryInputBox: {
      alignItems: 'center',
      marginRight: 12,
    },

    expiryLabel: {
      fontSize: 12,
      color: theme.secondaryText,
      marginBottom: 4,
    },

    expiryInput: {
      width: 60,
      height: 40,
      borderWidth: 1,
      borderRadius: 8,
      textAlign: 'center',
      fontSize: 15,
      borderColor: theme.border,
      backgroundColor: theme.card,
    },

    expiryHint: {
      fontSize: 11,
      color: theme.secondaryText,
      marginTop: 3,
      fontWeight: '700',
    },

    // 🧾 Bottom buttons (fixed to screen bottom)
    bottomButtonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      paddingHorizontal: 10,
      paddingVertical: 10,
      backgroundColor: theme.background,
      position: 'absolute',
      bottom: 10,
      left: 0,
      right: 0,
    },

    // 🎛️ Button styles
    actionButton: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 12,
      marginHorizontal: 5,
      borderRadius: 10,
    },

    saveButton: {
      backgroundColor: theme.accent,
      borderRadius: 10,
      paddingVertical: 12,
    },


    actionButtonText: {
      color: '#FFF',
      fontSize: 15,
      fontWeight: '700',
    },
  });
}
