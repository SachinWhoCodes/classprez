import { canAddSubject } from "@/components/checkLimits";
import icons from "@/constants/icons";
import { AuthContext } from "@/context/authContext";
import { useSubjects } from "@/context/subjectContext";
import { db } from "@/firebaseConfig";
import DateTimePicker from '@react-native-community/datetimepicker';
import { format } from 'date-fns';
import { router } from "expo-router";
import { collection, doc, setDoc } from 'firebase/firestore';
import React, { useContext, useState } from "react";
import { Alert, Button, Image, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const AddSubjectScreen = () => {

    const { user } = useContext(AuthContext);
    const [name, setName] = useState('');
    const [addButtonClicked, setAddButtonClicked] = useState(false);
    const [faculty, setFaculty] = useState('');
    const [threshold, setThreshold] = useState('');
    const [schedule, setSchedule] = useState({});
    const [attended, setAttended] = useState('');
    const [classesHeld, setClassesHeld] = useState('');
    const [showPicker, setShowPicker] = useState(false);
    const [pickerTarget, setPickerTarget] = useState(null);
    const [subType, setSubType] = useState('theoryClass');
    const { subjects } = useSubjects();
    const [weekButtonData, setWeekButtonData] = useState({
      'Monday':0,
      'Tuesday':0,
      'Wednesday':0,
      'Thursday':0,
      'Friday':0,
      'Saturday':0,
      'Sunday':0
    })

    const handleAddTimeSlot = (day) => {
        setSchedule(prev => ({
        ...prev,
        [day]: [...(prev[day] || []), { from: '', to: '' }]
        }));
        setWeekButtonData(last => ({
          ...last,
          [day]:1,
        }))
    };

    const handleDeleteTimeSlot = (day, index) => {
      const updated = { ...schedule };
      updated[day].splice(index, 1);

      if(updated[day].length === 0){
        delete updated[day];
        setWeekButtonData(last => ({
          ...last,
          [day]:0,
        }))
      }
      setSchedule(updated);
    }

    const handleTimeChange = (event, selectedTime) => {
      if (!selectedTime) return setShowPicker(false);

      const timeStr = format(selectedTime, 'HH:mm');
      const { day, index, field } = pickerTarget;
      const updated = { ...schedule };
      updated[day][index][field] = timeStr;
      setSchedule(updated);
      setShowPicker(false);
    };

    const openTimePicker = (day, index, field) => {
        setPickerTarget({ day, index, field });
        setShowPicker(true);
      };

    const saveSubject = async () => {

      setAddButtonClicked(true);

      if (!canAddSubject(user, subjects.length)) {
        Alert.alert('Limit reached', 'Free users can only have up to 10 subjects. Upgrade for unlimited subjects.');
        router.replace('/(root)/go-premium');
        setAddButtonClicked(false);
        return;
      }

      if (!name || !faculty || !threshold) {
        setAddButtonClicked(false);
        return Alert.alert('Missing fields', 'Please fill all required fields.');
      }
      const attenNum = parseInt(attended);
      const heldNum = parseInt(classesHeld)
      if(attenNum > heldNum){
        setAddButtonClicked(false);
        return Alert.alert("Don't be smart!, 'You can't attend more classes than held");
      }

      try {
        const subjectRef = doc(collection(db, `users/${user.userId}/subjects`));
        await setDoc(subjectRef, {
          name,
          faculty,
          thresholdPercent: parseInt(threshold),
          schedule,
          classType: subType,
          totalClasses: parseInt(classesHeld, 10),
          attendedClasses: parseInt(attended, 10),
          createdAt: new Date()
        });

        Alert.alert('Success', 'Subject added!');
        setName('');
        setFaculty('');
        setThreshold('');
        setSchedule({});
        setAttended('');
        setClassesHeld('');
        setAddButtonClicked(false);
        setWeekButtonData({
          'Monday':0,
          'Tuesday':0,
          'Wednesday':0,
          'Thursday':0,
          'Friday':0,
          'Saturday':0,
          'Sunday':0
        })
      } catch (err) {
        console.error(err);
        setAddButtonClicked(false);
        Alert.alert('Error', 'Failed to save subject');
      }
    };


  return (
    <SafeAreaView className="h-full w-full bg-white">
          <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full h-full">
            <View className="w-full flex-col justify-start items-start p-4 mb-[300px]">
              <View className="flex  flex-row items-center justify-between mt-5 w-full mb-3">
                  <View className="flex flex-row items-center">
                    <Image
                      source={icons.edit}
                      className="size-10 rounded-full mr-1"
                    />
    
                    <View className="flex flex-col items-start ml-2 justify-center">
                      <Text className="text-xs font-rubik text-black-100">
                        Add New
                      </Text>
                      <Text className="text-base font-rubik-medium text-black-300">
                        Subject
                      </Text>
                    </View>
                  </View>
                    <TouchableOpacity 
                      className="flex flex-row items-center justify-center"
                      onPress={() => router.replace('/(root)/(tabs)/subjects')}>
                        <View className="flex-row justify-start items-center gap-2">
                          <Image source={icons.backArrow} className="size-6" />
                          <Text className="text-primary-300 text-lg font-rubik-medium">Back To Subjects</Text>
                        </View>
                    </TouchableOpacity>
              </View>
    
              <View className="w-full flex flex-col justify-start gap-6 items-center mt-10 mb-10">

                <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-md p-[10px] gap-[10px] mb-[5px]'>
                  <Image source={icons.shield} className='h-[25px] w-[25px]'/>
                  <TextInput className='text-black flex-1 font-rubik text-[15px] p-[5px] items-center' 
                  placeholder='Subject Name'
                  value={name} onChangeText={setName} 
                  placeholderTextColor='gray'
                  ></TextInput>
                </View>

                <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-md p-[10px] gap-[10px] mb-[20px]'>
                  <Image source={icons.shield} className='h-[25px] w-[25px]'/>
                  <TextInput className='text-black flex-1 font-rubik text-[15px] p-[5px] items-center' 
                  value={faculty} onChangeText={setFaculty}
                  placeholder="Faculty Name" 
                  placeholderTextColor='gray'
                  ></TextInput>
                </View>

                <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-md p-[10px] gap-[10px] mb-[20px]'>
                  <Image source={icons.shield} className='h-[25px] w-[25px]'/>
                  <TextInput className='text-black flex-1 font-rubik text-[15px] p-[5px] items-center' 
                  value={threshold}
                    onChangeText={setThreshold}
                    keyboardType="numeric"
                  placeholder="Threshold Attendance % (eg. 75)" 
                  placeholderTextColor='gray'
                  ></TextInput>
                </View>


                <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-md p-[10px] gap-[10px] mb-[20px]'>
                  <Image source={icons.shield} className='h-[25px] w-[25px]'/>
                  <TextInput className='text-black flex-1 font-rubik text-[15px] p-[5px] items-center' 
                  value={classesHeld}
                    onChangeText={setClassesHeld}
                    keyboardType="numeric"
                  placeholder="Classes Conducted Till Now (eg. 12)" 
                  placeholderTextColor='gray'
                  ></TextInput>
                </View>

                <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-md p-[10px] gap-[10px] mb-[20px]'>
                  <Image source={icons.shield} className='h-[25px] w-[25px]'/>
                  <TextInput className='text-black flex-1 font-rubik text-[15px] p-[5px] items-center' 
                  value={attended}
                    onChangeText={setAttended}
                    keyboardType="numeric"
                  placeholder="Classes Attended Till Now (eg. 8)" 
                  placeholderTextColor='gray'
                  ></TextInput>
                </View>

                <Text className="font-rubik-medium text-lg">Subject/Class Type</Text>
                <View className="flex flex-row justify-evenly w-full">
                  {subType === 'theoryClass'?
                  <TouchableOpacity
                    className="px-5 py-2 bg-green-400 rounded-md"
                  >
                    <Text className="font-rubik-medium text-[14px] text-white">Theory Class</Text>
                  </TouchableOpacity>:
                  <TouchableOpacity
                    onPress={() => setSubType('theoryClass')}
                    className="px-5 py-2 bg-gray-400 rounded-md"
                  >
                    <Text className="font-rubik-medium text-[14px] text-white">Theory Class</Text>
                  </TouchableOpacity>}
                  

                  {subType === 'lab'?
                  <TouchableOpacity
                    className="px-5 py-2 bg-red-400 rounded-md"
                  >
                    <Text className="font-rubik-medium text-[14px] text-white">Lab</Text>
                  </TouchableOpacity>:
                  <TouchableOpacity
                    onPress={() => setSubType('lab')}
                    className="px-5 py-2 bg-gray-400 rounded-md"
                  >
                    <Text className="font-rubik-medium text-[14px] text-white">Lab</Text>
                  </TouchableOpacity>}

                  {subType === 'other'?
                  <TouchableOpacity
                    className="px-5 py-2 bg-purple-400 rounded-md"
                  >
                    <Text className="font-rubik-medium text-[14px] text-white">Other</Text>
                  </TouchableOpacity>:
                  <TouchableOpacity
                    onPress={() => setSubType('other')}
                    className="px-5 py-2 bg-gray-400 rounded-md"
                  >
                    <Text className="font-rubik-medium text-[14px] text-white">Other</Text>
                  </TouchableOpacity>}
                </View>


                <Text className="font-rubik-bold text-[20px] mt-10">Weekly Schedule For This Subject</Text>

                {weekdays.map((day) => (
                  <View key={day} className="flex flex-col justify-start gap-1 mb-6 w-full">
                    <Text className="font-rubik-medium text-[18px]">{day}</Text>

                    {(schedule[day] || []).map((slot, index) => (
                      <View key={index} className="flex flex-row justify-between">
                        <TouchableOpacity
                          onPress={() => openTimePicker(day, index, 'from')}
                          className="px-5 py-2 bg-sky-500 rounded-md"
                        >
                          <Text className="font-rubik-medium text-[14px] text-white">{slot.from || 'Select From'}</Text>
                        </TouchableOpacity>

                        <View>
                          <Image source={icons.rightArrow} className='flex-1 size-5' resizeMode='contain'/>
                        </View>

                        <TouchableOpacity
                          onPress={() => openTimePicker(day, index, 'to')}
                          className="px-5 py-2 bg-sky-500 rounded-md"
                        
                        >
                          <Text className="font-rubik-medium text-[14px] text-white">{slot.to || 'Select To'}</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() => handleDeleteTimeSlot(day, index)}
                          className="px-5 py-2 bg-red-400 rounded-md"
                        
                        >
                          <Text className="font-rubik-medium text-[14px] text-white">Delete</Text>
                        </TouchableOpacity>
                      </View>
                    ))}
                    {weekButtonData[day] === 0 && <Button title={`Add time slot for ${day}`} onPress={() => handleAddTimeSlot(day)} />}
                    
                  </View>
                ))}


                <TouchableOpacity className='bg-black shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10'  onPress={saveSubject}>
                <View className='flex flex-row items-center justify-center gap-5'>
                    <Image
                        source={icons.heart}
                        className='w-5 h-5'
                        resizeMode='contain'
                    />
                    <Text className='text-lg font-rubik-medium text-white'>{addButtonClicked? "Processing...":"Add This Subject"}</Text>
                </View>
              </TouchableOpacity>
              </View>

            </View>
            {showPicker && (
              <DateTimePicker
                mode="time"
                value={new Date()}
                is24Hour={true}
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={handleTimeChange}
              />
            )}

            <View className="w-full flex flex-row justify-center pb-5">
              <Text className="w-full text-center font-rubik-medium text-gray-300 text-xl">Classprez by Acadable</Text>
            </View>
          </ScrollView>
        </SafeAreaView>
  );
};

const styles = {
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
  },
  inputHalf: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
  }
};

export default AddSubjectScreen;