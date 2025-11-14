import { StyleSheet } from 'react-native';

export default function getHomeStyles(theme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 40,
      backgroundColor: theme.background,
      width: '100%'
    },
    shareSaveIconContainer: { 
      position: 'absolute', 
      right: -4, 
      top: 2, 
      flexDirection: 'row', 
      alignItems: 'center', 
      padding:0,
      gap:30
    },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginHorizontal:10,
      marginBottom: 10,
      position: 'relative',
    },

    appTitle: {
      position: 'absolute',
      left: 0,
      right: 0,
      textAlign: 'center',
      fontSize: 25,
      fontWeight: 'bold',
      color: theme.accent, // or theme.primaryText if you’re using themes

    },

    iconButton: {
      padding: 5,
      borderColor: theme.accent,
      borderWidth: 2,
      borderRadius: 20,
      zIndex:80
    },

    centerSection: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6, // small space between "Beno" and icon (RN 0.71+)
    },

    themeToggleButton: {
      marginLeft: 6,
      padding: 4,
    },

    rightButton: {
      padding: 5,
    },

    searchFilterContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      margin: 10,
      marginBottom: 10,
    },

    searchInput: {
      flex: 1,
      color: theme.secondaryText,
      fontSize: 15,
      paddingVertical: 8,
      height: 45,
      borderRadius: 10,
      fontWeight: 500
    },

    filterButton: {
      justifyContent: 'center',
      marginLeft: 10,
    },

    toggleContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 10,
      marginBottom: 10
    },

    toggleButton: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: 12,
      borderRadius: 10,
      backgroundColor: theme.toggleInactive,
      borderWidth: 1,
      borderColor: theme.border,
    },

    activeToggle: {
      backgroundColor: theme.toggleActive,
      borderColor: theme.accent,
    },

    toggleText: {
      fontSize: 15,
      fontWeight: '700',
      color: theme.secondaryText,
    },

    activeToggleText: {
      color: theme.accent,
      fontWeight: '800',
    },

    list: {
      width: '100%',
    },

    requestCard: {
      backgroundColor: theme.card,
      borderRadius: 14,
      borderTopRightRadius: 0,
      marginHorizontal: 10,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: theme.border,
      borderBottomWidth: 3,
      borderBottomColor: theme.border,
      shadowColor: theme.shadow,
      shadowOpacity: 0.08,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 2 },
      elevation: 5,
    },

    cardHeader: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 10,
      marginHorizontal:10,
      
    },



    avatar: {
      borderWidth: 1,
      borderColor: theme.accent,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      margin: 10,
      marginLeft:0,
      marginBottom: 0,
      paddingVertical: 10,
      paddingHorizontal: 22,
    },

    avatarText: {
      color: theme.accent,
      fontWeight: '700',
      fontSize: 35,
    },

    userName: {
      flexDirection: 'row',
      alignItems: 'center',
      fontWeight: '500',
      color: theme.secondaryText,
      marginTop: 10
    },

    title: {
      color: theme.text,
      fontSize: 16,
      marginVertical: 5,
      fontWeight: 700
    },
    message: {
      fontSize: 14,
      color: theme.secondaryText,
      fontWeight: 600,
      lineHeight: 22,
      marginHorizontal:10,
    },

    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 6,
    },

    aidType: {
      fontSize: 13,
      fontWeight: '700',
      textTransform: 'uppercase',
    },

    ratingText: {
      fontSize: 16,
      marginLeft: 6,
      fontWeight: '600',
    },



    reviewContainer: {
      flexDirection: 'row',
      paddingTop: 2,
      alignItems: 'center',
      backgroundColor: theme.surface,
      borderBottomLeftRadius: 14,
      borderBottomRightRadius: 14
    },

    reviewHeader: {
      marginHorizontal: 10,
      gap: 4,
      flexDirection: 'column',
      justifyContent: 'flex-start'
    },


    reviewText: {
      fontSize: 13,
    },

    reactionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
    },

    reactionItem: {
      flexDirection: 'row',
      gap: 5,
      marginHorizontal: 5
    },

    reactionText: {
      fontSize: 16,
      fontWeight: '800',
    },

    seeReviewsButton: {
      position: 'absolute',
      borderRadius: 8,
      right: 10,
      bottom: 0,
      padding: 5,
      zIndex: 999
    },
    overlayBackground: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.6)',
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
    },

    overlayCard: {
      width: '90%',
      maxHeight: '80%',
      borderRadius: 16,
      elevation: 10,
      shadowColor: '#000',
      shadowOpacity: 0.4,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
    },

    overlayTitle: {
      fontSize: 20,
      fontWeight: '800',
      marginBottom: 6,
    },

    overlaySubtitle: {
      marginTop: 10,
      fontSize: 16,
      fontWeight: '700',
      marginBottom: 4,
    },

    closeButton: {
      alignSelf: 'center',
      marginVertical: 10,
      paddingHorizontal: 28,
      paddingVertical: 8,
      borderRadius: 8,
    },

    closeButtonText: {
      color: '#fff',
      fontWeight: '700',
      fontSize: 15,
    },

    modalBackdrop: {
      flex: 1,
      backgroundColor: theme.overlay,
      justifyContent: 'center',
      alignItems: 'center',

    },

    modalBackgroundTouchable: {
      ...StyleSheet.absoluteFillObject,
    },

    modalContainer: {
      width: '90%',
      maxHeight: '70%',
      borderRadius: 14,
      paddingVertical: 12,
      borderWidth: 1,
      borderColor: "#a6a4afff",
      zIndex: 2,
    },

    modalTitle: {
      fontSize: 18,
      fontWeight: '700',
      marginBottom: 10,
      textAlign: 'center',
    },

    modalScroll: {
      paddingHorizontal: 16,
    },

    modalReviewBox: {
      borderBottomWidth: 1,
      borderColor: '#ccc',
      paddingVertical: 8,
    },

    modalReviewName: {
      fontWeight: '700',
      fontSize: 14,
    },

    modalReviewText: {
      fontSize: 13,
      marginTop: 3,
    },

    modalReviewHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },

    tooltipWrapper: {
      position: 'relative',
      marginHorizontal: 5,
    },

    tooltipContainer: {
      position: 'absolute',
      top: 22,
      right: 0,
      alignItems: 'center',
      zIndex: 999,
    },

    tooltipBox: {
      paddingVertical: 3,
      paddingHorizontal: 2,
      borderRadius: 8,
      borderWidth: 1,
      shadowColor: '#000',
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 4,
      minWidth: 130,
      alignItems: 'center',
    },

    tooltipText: {
      fontSize: 12,
      fontWeight: '500',
      textAlign: 'center',
    },

    verificationWrapper: {
      position: 'relative',
      justifyContent: 'center',
      alignItems: 'center',
    },

  });
}
