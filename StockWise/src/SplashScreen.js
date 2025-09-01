import React from "react";
import { View } from "react-native";
import Styles from "../assets/Styles";
import Logo from "../assets/Logo.svg";

const SplashScreen = () => {
  return (
    <View style={Styles.screen}>
      <Logo />
    </View>
  );
};

export default SplashScreen;
