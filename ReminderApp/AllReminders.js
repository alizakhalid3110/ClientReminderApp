import React from "react";


import { auth ,db} from "../firebase";
import { updateDoc } from "firebase/firestore";
import { collection, getDocs, onSnapshot, query,doc,where } from "firebase/firestore";
import { useEffect,useState } from "react";
import { View,Text,Image,TouchableOpacity, StyleSheet, ScrollView
} from "react-native";

import Entypo from '@expo/vector-icons/Entypo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';





const AllReminders=({navigation})=>{
    const [Reminders,SetReminders]=useState([]);
    useEffect(()=>{
        const user=auth.currentUser;
        if(!user){
            return;
        }
        const q=query(collection(db,'Reminders'),
    
    where('userId', '==', user.uid)
)

const unsub=onSnapshot(q,(snapShort)=>{

let temp=[];
snapShort.forEach((doc)=>{
    temp.push({
        id:doc.id,
        ...doc.data()
    });
   

});

   console.log('new',temp);

      SetReminders(temp);



});
  return () => unsub();
 
        
    },[])



     const markCompleted=async(id)=>{

   
    await updateDoc(doc(db,'Reminders',id),
    {
      state:'completed'
    }
  
  )

  }
    return(
        <View style={styles.main}>
           <View style={styles.head}>
            <AntDesign name="arrow-left" size={30} color="#5b42e6" />
           

             <Text style={{fontWeight:900,fontSize:20}}>All Reminders</Text>
             <Entypo name="circle-with-plus" size={26} color="#5b42e6" />
           </View>



             <ScrollView showsVerticalScrollIndicator={false}>
               <View>
                 {
                      Reminders.length > 0 ? (
                        Reminders.map((item, index) => (
                          <View key={index} style={styles.reminderBox}>
                          <View style={{flexDirection:'row',gap:10}}>
                            <FontAwesome name="user-circle" size={30} color="gray" />
                             <View>
                             <Text style={{fontSize:12,fontWeight:900}}>{item.clientName}</Text>
                            <Text style={{fontSize:10,color:'gray',marginTop:3}}>{item.topic}</Text>
                           </View>
                          </View>
                           <View style={{flexDirection:'row',gap:20}}>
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
                            <TouchableOpacity>
                              <AntDesign name="delete" size={16} color="gray" />
                            </TouchableOpacity>
                           </View>
            
                          </View>
                        ))
            
                      ) : (
                        <>
                          <View style={{ alignSelf: 'center', marginTop: '40%' }}>
                            <Image source={require('../assets/no-removebg-preview.png')} style={{ height: 100, width: 100 }} />
                            <Text style={styles.noRem}>No reminders</Text>
                          </View>
                        </>
                      )
                    }
               </View>
             </ScrollView>
        </View>
    )
};

export default AllReminders;
const styles=StyleSheet.create({
    noRem: {
    color: 'black',
    fontWeight: '800',
    fontSize: 12,
    marginTop: 7

  },
   reminderBox:{
backgroundColor:'white',
borderRadius:18,
padding:15,
elevation:1,
flexDirection:'row',
justifyContent:'space-between',
marginBottom:16

  },
  head:{
    marginTop:40,
    flexDirection:'row',
    justifyContent:'space-between',
    marginBottom:30
  },
  main:{
    padding:25
  }
})