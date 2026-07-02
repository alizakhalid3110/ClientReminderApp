import React, { useState } from "react";
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, Platform, Alert } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Feather from '@expo/vector-icons/Feather';
import { DateTimePickerAndroid } from "@react-native-community/datetimepicker";
import { useRoute } from "@react-navigation/native";
import { updateDoc,doc ,collection} from "firebase/firestore";
import { db } from "../../firebase";





const Edit = () => {
    const route = useRoute();
    const item = route.params;

    const [date, setDate] = useState(new Date());
    const [mode, setMode] = useState('date');
    const [show, setShow] = useState(false);
    const [text, setText] = useState('empty');
    const [selectedDate, setSelectedDate] = useState(item.date);
    const [selectedTime, setSelectedTime] = useState(item.time);




    const [name, setName] = useState(item.clientName);
    const [phone, setPhone] = useState(item.cphone);
    const [repeat, setRepeat] = useState(item.repeat)
    const [topic, setTopic] = useState(item.topic);
    const [status, setStatus] = useState(item.state)



const updateReminder=async(id)=>{

    await updateDoc(doc(db,'Reminders',id),{
        clientName:name,
        cphone:phone,
        topic:topic,
        state:status,
        repeat:repeat,
        time:selectedTime,
        date:selectedDate
    })

}



    const onChange = (event, selectedDateValue) => {
        if (selectedDateValue) {

            setDate(selectedDateValue);

            if (mode === 'date') {
                setSelectedDate(selectedDateValue.toDateString());
            }

            if (mode === 'time') {
                setSelectedTime(
                    selectedDateValue.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                    })
                );
            }
        }
    };
    const showMode = (currentMode) => {

        setMode(currentMode);

        DateTimePickerAndroid.open({
            value: date,
            onChange,
            mode: currentMode,
            is24Hour: true,
        });
    };




    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <AntDesign name="left-circle" size={25} color="black" />
                <Text style={styles.hText}>Your Reminder</Text>
                <FontAwesome name="check-square" size={25} color="#6953e4" />

            </View >
            <View style={{ alignSelf: 'center', marginTop: 40 }}>
                <EvilIcons name="user" size={100} color="black" style={{}} />

            </View>

            {/* inputs */}
            <View>
                {/* 1st */}

                <Text style={styles.inputHeading}>Client Name</Text>
                <View style={styles.input}>
                    <TextInput placeholder="Enter Client Name"
                        value={name}
                        onChangeText={(text) => setName(text)}
                        placeholderTextColor={'gray'}
                        style={{
                            fontSize: 12,
                            fontWeight: '800',

                        }}

                    />
                    <FontAwesome5 name="user" size={18} color="gray" style={{ marginTop: 6 }} />

                </View>
                <Text style={styles.inputHeading}>Phone Number</Text>
                <View style={styles.input}>
                    <TextInput placeholder="Enter Client pone"
                        placeholderTextColor={'gray'}
                        value={phone}
                        onChangeText={(text) => setPhone(text)}
                        style={{
                            fontSize: 12,
                            fontWeight: '800',

                        }}

                    />
                    <Feather name="phone" size={18} color="gray" style={{ marginTop: 6 }} />

                </View>
                <Text style={styles.inputHeading}>Service/Topic</Text>
                <View style={styles.input}>
                    <TextInput placeholder="Enter Topic"
                        value={topic}
                        onChangeText={(text) => setTopic(text)}
                        placeholderTextColor={'gray'}
                        style={{
                            fontSize: 12,
                            fontWeight: '800',

                        }}

                    />
                    <MaterialIcons name="topic" size={19} color="gray" style={{ marginTop: 6 }} />

                </View>
                <Text style={styles.inputHeading}>Follow-up Date</Text>
                <TouchableOpacity
                    style={styles.input2}
                    onPress={() => showMode('date')}
                >
                    <Text style={styles.input2Text}>
                        {selectedDate || 'Select Date'}
                    </Text>

                    <FontAwesome
                        name="calendar"
                        size={16}
                        color="gray"
                        style={{ marginTop: 4 }}
                    />
                </TouchableOpacity>
                <Text style={styles.inputHeading}>Follow-up Time</Text>
                <TouchableOpacity
                    style={styles.input2}
                    onPress={() => showMode('time')}
                >
                    <Text style={styles.input2Text}>
                        {selectedTime || 'Select Time'}
                    </Text>

                    <AntDesign
                        name="field-time"
                        size={19}
                        color="gray"
                        style={{ marginTop: 4 }}
                    />
                </TouchableOpacity>
                <Text style={styles.inputHeading}>Repeat</Text>
                <View style={styles.input}>
                    <TextInput placeholder="No repeat"
                        placeholderTextColor={'gray'}
                        style={{
                            fontSize: 12,
                            fontWeight: '800',

                        }}

                    />
                    <MaterialIcons name="loop" size={19} color="gray" style={{ marginTop: 6 }} />

                </View>






            </View>
            <TouchableOpacity style={styles.btn}onPress={()=>updateReminder(item.id)}>
                <Text style={styles.btnText}>Update</Text>
            </TouchableOpacity>

        </View>
    )
};

export default Edit;



const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fdf9f9ea',
        flex: 1,
        marginTop: 30,
        padding: 27
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    hText: {
        fontSize: 19,
        fontWeight: 900
    },
    input: {

        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingLeft: 7,
        paddingRight: 7,
        borderColor: 'gray',
        borderWidth: 1,
        borderRadius: 15,
        marginTop: 5,
        marginBottom: 19
    },
    inputHeading: {
        fontWeight: '900',
        fontSize: 12
    },
    btn: {
        backgroundColor: "#6953e4",
        padding: 13,
        marginTop: 7,

        borderRadius: 15
    },
    btnText: {
        color: '#e5e3e3',
        textAlign: 'center',
        fontWeight: 500,
        fontSize: 15
    },
    input2: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 7,
        borderRadius: 15,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 19,
        marginTop: 5

    },
    input2Text: {
        color: 'gray',
        fontSize: 12,
        fontWeight: 500,


    }
})