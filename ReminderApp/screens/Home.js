import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { collection, getDocs, onSnapshot, query, where, updateDoc, doc } from "firebase/firestore";
import States from "../components/states";
import { db, auth } from "../../firebase";

const Home = ({ navigation }) => {


  const [reminders, setReminders] = useState([]);


  useEffect(() => {
    const today = new Date().toDateString();

    console.log(today);
    // Thu May 21 2026
    const user = auth.currentUser;
    if (!user) {
      return;
    }
    const q = query(collection(db, 'Reminders'),
      where('userId', '==', user.uid),
      where('date', '==', today)
    )

    const unsub = onSnapshot(q, (snapshot) => {

      let temp = [];

      snapshot.forEach((doc) => {
        temp.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      console.log(temp);

      setReminders(temp);
    });

  return () => unsub();
    

  }, []);

      const todays=reminders.length
      console.log(todays)
  


  //function for the updation of doc:



  const markCompleted=async(id)=>{

   
    await updateDoc(doc(db,'Reminders',id),
    {
      state:'completed'
    }
  
  )

  }








  return (
    <ScrollView style={styles.container}>
      <View>
        <View style={styles.header}>
          <View >
            <Text style={styles.txt1}>Hello Zain!</Text>
            <Text style={styles.txt2}>you have {todays} reminders today</Text>
          </View>
          <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3830/3830274.png' }}
            style={{ height: 80, width: 80, marginLeft: 70 }}
          />

        </View>
       
<View>

  <States todays={todays}/>
</View>

        <View style={styles.header2}>
          <Text style={styles.today}>Today's Reminders</Text>
          <TouchableOpacity>
            <Text style={styles.viewa}>View All</Text>
          </TouchableOpacity>
        </View>






        {
          reminders.length > 0 ? (
            reminders.map((item, index) => (
              <View key={index} style={styles.reminderBox}>
              <View style={{flexDirection:'row',gap:10}}>
                <FontAwesome name="user-circle" size={30} color="gray" />
                 <View>
                 <Text style={{fontSize:12,fontWeight:900}}>{item.clientName}</Text>
                <Text style={{fontSize:10,color:'gray',marginTop:3}}>{item.topic}</Text>
               </View>
              </View>
               <View style={{flexDirection:'row',gap:40}}>
                <View>
                  <Text style={{fontSize:12,color:'#5b42e6'}}>{item.time}</Text>
                  <Text style={{fontSize:10,  color:item.state === 'completed' ? 'green' : 'red',marginTop:3}}>{item.state}</Text>

                </View>
                 <TouchableOpacity onPress={() => navigation.navigate('Edit', { ...item })}>
                  <Entypo name="arrow-long-right" size={24} color="maroon" />
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>markCompleted(item.id)}>
                <FontAwesome name="check-circle" size={24}   color={item.state === 'completed' ? 'green' : 'black'} />
                </TouchableOpacity>
               </View>

              </View>
            ))

          ) : (
            <>
              <View style={{ alignSelf: 'center', marginTop: '40%' }}>
                <Image source={require('../../assets/no-removebg-preview.png')} style={{ height: 100, width: 100 }} />
                <Text style={styles.noRem}>No reminders for today</Text>
              </View>
            </>
          )
        }

        

      </View>
    </ScrollView>
  )
};

export default Home;
const styles = StyleSheet.create({

  container: {
    padding: 20
  },
  header: {
    backgroundColor: "#5b42e6",
    height: 110,
    marginTop: 30,
    borderRadius: 20,
    padding: 10,
    flexDirection: 'row'
  },
  txt1: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 22
  },
  txt2: {
    color: 'white',
    fontSize: 11, marginTop: 9
  },


  noRem: {
    color: 'black',
    fontWeight: '800',
    fontSize: 12,
    marginTop: 7

  },
  today: {
    fontWeight: 900,
   
    fontSize: 14,
    marginBottom:20
  },
  header2:{
flexDirection:'row',justifyContent:'space-between', marginTop: 14,
  },
  viewa:{
color:'#5b42e6',
fontWeight:900,
fontSize:13
  },
  reminderBox:{
backgroundColor:'white',
borderRadius:18,
padding:15,
elevation:1,
flexDirection:'row',
justifyContent:'space-between',
marginBottom:13

  },



})


