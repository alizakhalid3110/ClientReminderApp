import React, { useState,useEffect } from "react";
import { View,Text ,StyleSheet,TouchableOpacity} from "react-native";
import { db } from "../../firebase";
import { onSnapshot,collection,query,where } from "firebase/firestore";
import { useSafeAreaFrame } from "react-native-safe-area-context";
import { auth } from "../../firebase";

//icons imports
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome from '@expo/vector-icons/FontAwesome';


const States=({todays})=>{
    const [Reminders,setReminders]=useState([]);
    // const [pending,setPending]=useState('');
    // const [complete,setComplate]=useState('')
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


const pendings=Reminders.filter( 
    (item)=>item.state === 'pending'
);
const Completed=Reminders.filter( 
    (item)=>item.state === 'completed'
);
const missed=Reminders.filter( 
    (item)=>item.state === 'missed'
);

      return(
    <View>
      <View style={styles.dashboard}>
                <View style={styles.box1}>
      
                  <Entypo name="calendar" size={16} color="#5b42e6" style={{ marginLeft: '36%', marginTop: 8 }} />
                  <Text style={styles.boxText}>{todays}</Text>
                  <Text style={styles.boxedText}>todays</Text>
      
                </View>
                <View style={styles.box2}>
      
                  <FontAwesome6 name="note-sticky" size={16} color="brown" style={{ marginLeft: '36%', marginTop: 8 }} />
                  <Text style={styles.boxText}>{pendings.length}</Text>
                  <Text style={styles.boxedText}>pendings</Text>
      
                </View>
                <View style={styles.box3}>
                  <AntDesign name="check-circle" size={17} color="green" style={{ marginLeft: '36%', marginTop: 8 }} />
                  <Text style={styles.boxText}>{Completed.length}</Text>
                  <Text style={styles.boxedText}>Completed</Text>
      
      
      
                </View>
              </View>
    </View>
      )
};

export default States;
const styles=StyleSheet.create({
      dashboard: {
    marginTop: 11, flexDirection: 'row', justifyContent: 'space-between', padding: 10,
  },
  box1: {
    height: 93, width: 97, backgroundColor: '#fddba9', borderRadius: 20
  },
  box2: {
    height: 93, width: 97, backgroundColor: '#fae1e2', borderRadius: 20
  },
  box3: {
    height: 93, width: 97, backgroundColor: '#c0f8d8', borderRadius: 20
  },
  boxText: {
    color: 'black',
    fontWeight: 900,
    fontSize: 19,
    textAlign: 'center',
    marginTop: 3
  },
  boxedText: {
    color: 'black',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 3
  },
})