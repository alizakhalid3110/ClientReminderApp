import React, { useState, useEffect } from "react";
import {
View,
Text,
StyleSheet,
FlatList
} from "react-native";

import { Calendar } from "react-native-calendars";
import FontAwesome from '@expo/vector-icons/FontAwesome';

import {
collection,
query,
where,
onSnapshot
} from "firebase/firestore";
import { auth ,db} from "../../firebase";


const CalenderC = () => {

// today's date automatically
const today = new Date().toISOString().split('T')[0];

const [selectedDate, setSelectedDate] = useState(today);

const [reminders, setReminders] = useState([]);
const formattedDate = new Date(selectedDate).toDateString();

useEffect(() => {

const user = auth.currentUser;

if (!user) {
  return;
}

// convert selected date


const q = query(
  collection(db, "Reminders"),
  where("userId", "==", user.uid),
  where("date", "==", formattedDate)
);

const unsub = onSnapshot(q, (snapshot) => {

  let temp = [];

  snapshot.forEach((doc) => {

    temp.push({
      id: doc.id,
      ...doc.data()
    });

  });

  setReminders(temp);

});

return () => unsub();

}, [selectedDate]);

return (

<View style={styles.container}>
  <View style={styles.block}>
      <FontAwesome name="bars" size={24} color="black" />
       <Text style={styles.heading}>
    Calendar
  </Text>
<FontAwesome name="calendar" size={24} color="black" />
 
  </View>

  <Calendar

    current={today}

    onDayPress={(day) => {

      setSelectedDate(day.dateString);

    }}

    markedDates={{
      [selectedDate]: {
        selected: true,
        selectedColor: "#6953e4"
      }
    }}

    theme={{
      todayTextColor: "#6953e4",
      arrowColor: "#6953e4",
      selectedDayBackgroundColor: "#6953e4"
    }}
  />

  <Text style={styles.reminderHeading}>
    {formattedDate}
  </Text>

  <FlatList
    data={reminders}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (

      <View style={styles.card}>

        <Text style={styles.name}>
          {item.clientName}
        </Text>

        <Text>
          {item.topic}
        </Text>

        <Text style={styles.time}>
          {item.time}
        </Text>

      </View>

    )}
  />

</View>

);

};

export default CalenderC ;

const styles = StyleSheet.create({

container: {
flex: 1,
backgroundColor: "#fff",
padding: 26,
paddingTop: 50,


},
block:{
flexDirection:'row',
justifyContent:'space-between'
},
heading: {
fontSize: 24,
fontWeight: "bold",
marginBottom: 20
},

reminderHeading: {
fontSize: 18,
fontWeight: "bold",
marginTop: 20,
marginBottom: 10
},

card: {
backgroundColor: "#f5f5f5",
padding: 15,
borderRadius: 15,
marginBottom: 10
},

name: {
fontWeight: "bold",
fontSize: 16
},

time: {
color: "#6953e4",
marginTop: 5
}

});
