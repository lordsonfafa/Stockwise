import { StyleSheet } from "react-native";

const Styles = StyleSheet.create({
  MainHeader: {
    backgroundColor: "#ccfccf",
    padding: 5,
    marginTop: "0%",
    paddingTop: "10%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  header2: {
    fontWeight: "semibold",
    fontSize: 18,
  },
  header3: {
    fontWeight: "semibold",
    fontSize: 16,
  },
  header1: {
    fontSize: 22,
    fontWeight: "semibold",
  },
  subheading: {
    fontWeight: "medium",
    fontSize: 24,
  },
  //small text for info with gray color
  caption: {
    fontSize: 12,
    fontWeight: "light",
    color: "#a2a1a8",
  },
  //style for screen
  screen: {
    backgroundColor: "#ccfccf",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    // marginTop: 50,
  },
});

export default Styles;
