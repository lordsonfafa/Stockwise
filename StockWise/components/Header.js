import React from "react";
import { View, Text, Image } from "react-native";
import Styles from "../assets/Styles";
import dummyUserData from "../Dummydata/UserInfo";

const CustomHeader = () => {
  const names = [dummyUserData.firstname, dummyUserData.surname];
  const fullname = names.join(" ");
  return (
    <View style={Styles.MainHeader}>
      <View>
        <Text style={Styles.header2}>Hello {dummyUserData.firstname} 👋🏻</Text>
        <Text style={Styles.caption}>Good Morning</Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          borderWidth: 1,
          borderColor: "#a2a1a8",
          padding: 3,
          width: "45%",
          gap: 5,
          borderRadius: 10,
        }}
      >
        <Image source={dummyUserData.profilePicture} width={60} />
        <View>
          <Text style={Styles.header3}>{fullname}.</Text>
          <Text style={Styles.caption}>{dummyUserData.position}</Text>
        </View>
      </View>
    </View>
  );
};

export default CustomHeader;
