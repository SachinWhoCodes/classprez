import icons from "@/constants/icons";
import { AuthContext } from "@/context/authContext";
import { db } from "@/firebaseConfig";
import { formatDistanceToNow } from "date-fns";
import { router } from "expo-router";
import { collection, deleteDoc, doc, getDocs, query, updateDoc } from "firebase/firestore";
import React, { useContext, useEffect, useState } from "react";
import { Alert, FlatList, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const importanceColors = {
  low: "bg-yellow-400",
  medium: "bg-green-400",
  high: "bg-red-400"
};

const TasksScreen = () => {
  const { user } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);


  // Fetch tasks from Firestore
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, `users/${user.userId}/tasks`));
      const querySnapshot = await getDocs(q);
      let list = [];
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const dueDate = data.dueDate?.toDate();
        list.push({
          id: docSnap.id,
          ...data,
          dueDate
        });
      });

      // Auto-remove done tasks that are past today
      const today = new Date();
      for (const task of list) {
        if (task.done && task.dueDate < today) {
          await deleteDoc(doc(db, `users/${user.userId}/tasks`, task.id));
        }
      }

      // Filter out deleted done tasks
      list = list.filter(task => !(task.done && task.dueDate < today));

      // Sort by dueDate
      list.sort((a, b) => a.dueDate - b.dueDate);

      setTasks(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.userId !== "abc_userId") {
      fetchTasks();
    }
  }, [user.userId]);

  // Mark task as done
  const markTaskDone = async (taskId) => {
    try {
      await updateDoc(doc(db, `users/${user.userId}/tasks`, taskId), { done: true });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete task
  const deleteTask = async (taskId) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteDoc(doc(db, `users/${user.userId}/tasks`, taskId));
            fetchTasks();
          } catch (err) {
            console.error(err);
          }
        }
      }
    ]);
  };

  return (
    <SafeAreaView className="h-full w-full bg-white">
      <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full h-full">
        <View className="w-full flex-col justify-start items-start p-4 mb-40">
          
          {/* HEADER */}
          <View className="flex flex-row items-center justify-between mt-5 w-full mb-3">
            <View className="flex flex-row items-center">
              <Image source={icons.calendar} className="size-10 rounded-full mr-1" />
              <View className="flex flex-col items-start ml-2 justify-center">
                <Text className="text-xs font-rubik text-black-100">Manage</Text>
                <Text className="text-base font-rubik-medium text-black-300">Tasks</Text>
              </View>
            </View>
            <TouchableOpacity 
              className="flex flex-row items-center justify-center"
              onPress={() => router.push('/(root)/internships')}>
                <View className="flex-row justify-start items-center gap-2">
                  <Image source={icons.filter} className="size-6" />
                  <Text className="text-primary-300 text-lg font-rubik-medium">Internships</Text>
                </View>
            </TouchableOpacity>
          </View>

          {/* ADD BUTTON */}
          <View className="w-full flex flex-row justify-start gap-6 items-center mt-10 mb-10">
            <TouchableOpacity className='bg-black shadow-md shadow-zinc-300 rounded-full w-full py-4' onPress={() => router.push('/(root)/add-task')}>
              <View className='flex flex-row items-center justify-center gap-5'>
                <Image source={icons.edit} className='w-5 h-5' resizeMode='contain' />
                <Text className='text-lg font-rubik-medium text-white'>ADD A TASK</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* IMPORTANCE LEGEND */}
          <View className="w-full flex flex-row justify-start gap-6 items-center mt-10">
            {Object.keys(importanceColors).map(level => (
              <View key={level} className="flex flex-row justify-start items-center gap-2">
                <View className={`p-[10px] rounded-lg ${importanceColors[level]}`}></View>
                <Text className="font-rubik-medium text-[12px] capitalize">{level}</Text>
              </View>
            ))}
          </View>

          {/* TASK LIST */}
          <View className="w-full flex flex-col justify-start items-center mt-10">
            <FlatList
              className="w-full"
              data={tasks}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => {
                const overdue = item.dueDate < new Date() && !item.done;
                const dueText = overdue
                  ? `Due ${formatDistanceToNow(item.dueDate)} ago`
                  : `In ${formatDistanceToNow(item.dueDate)}`;
                
                return (
                  <View className="p-4 mb-2 bg-white shadow-lg shadow-zinc-300 rounded-lg w-full flex-row justify-start items-start gap-3">
                    {/* Importance Color */}
                    <View className="flex-col justify-start items-start pt-[14px]">
                      <View className={`p-[12px] rounded-lg ${importanceColors[item.importance] || 'bg-gray-300'}`}></View>
                    </View>

                    {/* Task Content */}
                    <View className="flex-1 bg-white p-4 flex-col justify-start">
                      <Text className="font-rubik-bold text-[15px]">{item.title}</Text>
                      <Text className="text-md font-rubik-medium text-gray-500">{item.description}</Text>
                      <Text className={`mt-1 text-sm ${overdue ? 'text-red-500' : 'text-gray-400'}`}>{dueText}</Text>

                      {/* Buttons */}
                      <View className="flex-row justify-between flex-wrap gap-4 mt-7">
                        {!item.done && (
                          <TouchableOpacity onPress={() => markTaskDone(item.id)} className='bg-green-400 shadow-lg shadow-zinc-300 rounded-md w-[45%] py-4'>
                            <View className='flex flex-row items-center justify-center gap-5'>
                              <Text className='text-sm font-rubik-medium text-white'>Done</Text>
                            </View>
                          </TouchableOpacity>
                        )}

                        <TouchableOpacity onPress={() => deleteTask(item.id)} className='bg-gray-400 shadow-lg shadow-zinc-300 rounded-md w-[45%] py-4'>
                          <View className='flex flex-row items-center justify-center gap-5'>
                            <Text className='text-sm font-rubik-medium text-white'>Delete</Text>
                          </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                );
              }}
              ListEmptyComponent={<Text className="text-gray-400 mt-5 text-center">No tasks yet</Text>}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TasksScreen;
