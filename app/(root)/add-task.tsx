import { canAddTask } from "@/components/checkLimits";
import icons from "@/constants/icons";
import { useAuth } from "@/context/authContext";
import { useTasks } from "@/context/taskContext";
import { db } from "@/firebaseConfig";
import DateTimePicker from '@react-native-community/datetimepicker';
import { format } from "date-fns";
import { router } from "expo-router";
import { collection, doc, setDoc, Timestamp } from "firebase/firestore";
import React, { useState } from "react";
import { Alert, Image, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const AddTaskScreen = () => {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [addTaskClicked, setAddTaskClicked] = useState(false);
  const [importance, setImportance] = useState('medium');
  const [dueDate, setDueDate] = useState(new Date());

  const { tasks } = useTasks();

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const saveTask = async () => {

    if (!canAddTask(user, tasks.length)) {
      Alert.alert('Limit reached', 'Free users can only have up to 10 subjects. Upgrade for unlimited subjects.');
      router.replace('/(root)/go-premium')
      return;
    }

    if (!title || !description) {
      return Alert.alert('Missing Fields', 'Please fill all the required fields.');
    }
    try {
      const taskRef = doc(collection(db, `users/${user.userId}/tasks`));
      await setDoc(taskRef, {
        title,
        description,
        dueDate: Timestamp.fromDate(dueDate), // safe for sorting
        importance,
        done: false,
        createdAt: Timestamp.now()
      });
      Alert.alert('Success', 'Task added successfully!');
      setTitle('');
      setDescription('');
      setImportance('medium');
      setDueDate(new Date());
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to save task');
    }
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const updated = new Date(dueDate);
      updated.setFullYear(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
      setDueDate(updated);
    }
  };

  const onTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const updated = new Date(dueDate);
      updated.setHours(selectedTime.getHours(), selectedTime.getMinutes());
      setDueDate(updated);
    }
  };

  return (
    <SafeAreaView className="h-full w-full bg-white">
      <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full h-full">
        <View className="w-full flex-col justify-start items-start p-4 mb-[300px]">
          {/* HEADER */}
          <View className="flex  flex-row items-center justify-between mt-5 w-full mb-3">
            <View className="flex flex-row items-center">
              <Image source={icons.calendar} className="size-10 rounded-full mr-1" />
              <View className="flex flex-col items-start ml-2 justify-center">
                <Text className="text-xs font-rubik text-black-100">Add New</Text>
                <Text className="text-base font-rubik-medium text-black-300">Task</Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => router.replace('/(root)/(tabs)/tasks')} className="flex flex-row items-center justify-center">
              <View className="flex-row justify-start items-center gap-2">
                <Image source={icons.backArrow} className="size-6" />
                <Text className="text-primary-300 text-lg font-rubik-medium">Back To Tasks</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* FORM */}
          <View className="w-full flex flex-col justify-start gap-6 items-center mt-10 mb-10">
            {/* Title */}
            <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-md p-[10px] gap-[10px] mb-[5px]'>
              <Image source={icons.shield} className='h-[25px] w-[25px]'/>
              <TextInput
                className='text-black flex-1 font-rubik text-[15px] p-[5px]'
                placeholder='Task Title'
                value={title}
                onChangeText={setTitle}
                placeholderTextColor='gray'
              />
            </View>

            {/* Description */}
            <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-md p-[10px] gap-[10px] mb-[20px]'>
              <Image source={icons.info} className='h-[25px] w-[25px]'/>
              <TextInput
                className='text-black flex-1 font-rubik text-[15px] p-[5px]'
                placeholder="Description..."
                placeholderTextColor='gray'
                value={description}
                onChangeText={setDescription}
                multiline
              />
            </View>

            {/* Date & Time Selectors */}
            <TouchableOpacity onPress={() => setShowDatePicker(true)} className="px-4 py-3 bg-blue-500 rounded-md w-full">
              <Text className="text-white font-rubik-medium">📅 {format(dueDate, "dd MMM yyyy")}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowTimePicker(true)} className="px-4 py-3 bg-green-500 rounded-md w-full">
              <Text className="text-white font-rubik-medium">⏰ {format(dueDate, "hh:mm a")}</Text>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={dueDate}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={onDateChange}
              />
            )}
            {showTimePicker && (
              <DateTimePicker
                value={dueDate}
                mode="time"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={onTimeChange}
              />
            )}

            {/* Importance */}
            <Text className="mt-4 font-bold">Importance</Text>
            <View className="flex-row gap-2 mt-2">
              {['low', 'medium', 'high'].map((level) => (
                <TouchableOpacity
                  key={level}
                  onPress={() => setImportance(level)}
                  className={`px-4 py-2 rounded-md ${importance === level ? 'bg-blue-600' : 'bg-gray-300'}`}
                >
                  <Text className="text-white capitalize">{level}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Save Button */}
            <TouchableOpacity onPress={saveTask} className='bg-black shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10'>
              <View className='flex flex-row items-center justify-center gap-5'>
                <Image source={icons.heart} className='w-5 h-5' resizeMode='contain' />
                <Text className='text-lg font-rubik-medium text-white'>{addTaskClicked? "Processing..." : "Add This Task"}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View className="w-full flex flex-row justify-center pb-5">
          <Text className="w-full text-center font-rubik-medium text-gray-300 text-xl">Classprez by Acadable</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddTaskScreen;
