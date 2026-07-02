import React, { useState, useEffect } from "react";
import {
View,
Text,
StyleSheet,
FlatList
} from "react-native";
import CalenderC from "./components/CalendarC";





const Calender = () => {
return(
  <View style={{flex:1}}>
   
    <CalenderC/>
  </View>
)

  
}

export default Calender;

