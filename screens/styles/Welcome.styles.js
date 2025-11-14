import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F3FF",
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#6C5CE7",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#4A456C",
    textAlign: "center",
    marginBottom: 15,
    fontWeight: "600",
    lineHeight: 22,
  },

  inputContainer: {
    flexDirection: "row",
    gap:5,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#D7CEFF",
    paddingHorizontal: 12,
    marginBottom: 15,
    shadowColor: "#E5DEFF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
  },

  input: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 15,
    color: "#685f91ff",
    borderWidth: 0,
    borderColor: "transparent",
    backgroundColor: "transparent",
    fontWeight:500,
    letterSpacing:1
  },

  primaryButton: {
    width: "100%",
    backgroundColor: "#6C5CE7",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#3E2FC2",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 10,
    borderBottomWidth: 4,
    borderBottomColor: "#513EDB",
    marginBottom: 10,
  },

  primaryButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "800",
  },

  errMessage: {
    color: "#887de0ff",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 14,
    fontWeight: "700",
  },

  otpSection: {
    alignItems: "center",
    marginTop: 20,
  },

  otpLabel: {
    fontSize: 16,
    color: "#6C5CE7",
    marginBottom: 10,
    fontWeight: "700",
  },

  otpInputRow: {
    flexDirection: "row",
    justifyContent: "center",
  },

  otpInput: {
    borderWidth: 1.5,
    borderColor: "#6C5CE7",
    borderRadius: 10,
    width: 42,
    height: 52,
    marginHorizontal: 5,
    textAlign: "center",
    fontSize: 20,
    color: "#6C5CE7",
    backgroundColor: "#FFFFFF",
    shadowColor: "#E5DEFF",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },

  otpOptionsRow: {
    flexDirection: "row",
    marginTop: 15,
  },

  optionText: {
    color: "#6C5CE7",
    marginHorizontal: 10,
    fontWeight: "700",
  },

  disabledOptionText: {
    color: "#aaa",
  },

  errorText: {
  color:"#6C5CE7",
  fontSize: 15,
  fontWeight:700,
  textAlign: "center",
},

});
