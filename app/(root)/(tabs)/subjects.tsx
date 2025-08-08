import icons from "@/constants/icons";
import images from "@/constants/images";
import { AuthContext } from "@/context/authContext";
import { db } from "@/firebaseConfig";
import { format } from "date-fns";
import { router } from "expo-router";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import React, { useContext, useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Image, Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const SubjectsScreen = () => {

  const { user } = useContext(AuthContext);
  const [subjectsToday, setSubjectsToday] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);


  const todayName = format(new Date(), 'EEEE'); // e.g., "Tuesday"

  console.log(user)


  const fetchSubjects = async () => {
      try {
        const snapshot = await getDocs(collection(db, `users/${user.userId}/subjects`));
        const allSubjects = [];

        snapshot.forEach(doc => {
          const data = doc.data();
          if (data.schedule && typeof data.schedule === 'object') {
            allSubjects.push({
              id: doc.id,
              ...data
            });
          }
        });

        setSubjectsToday(allSubjects);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };


  useEffect(() => {
    fetchSubjects();
  }, []);

  const deleteSubject = async (subjectId: string) => {
    const userId = user.userId; 
    try {
      // Step 1: Delete attendance subcollection
      const attendanceSnap = await getDocs(
        collection(db, `users/${userId}/subjects/${subjectId}/attendance`)
      );

      const batchDeletes = attendanceSnap.docs.map((docSnap) =>
        deleteDoc(doc(db, `users/${userId}/subjects/${subjectId}/attendance/${docSnap.id}`))
      );
      await Promise.all(batchDeletes);

      // Step 2: Delete the subject document
      await deleteDoc(doc(db, `users/${userId}/subjects/${subjectId}`));
      fetchSubjects();
      Alert.alert("Subject Deleted", `${subjectId} deleted from our cloud data.`)
    } catch (error) {
      console.log({ success: false, msg: error.message });
    }
  };

  const renderSubject = ({ item }) => {
    const { name, faculty, totalClasses, attendedClasses, classType } = item;
    const missedClasses = totalClasses - attendedClasses;
    const attendancePercent = totalClasses > 0 ? ((attendedClasses / totalClasses) * 100).toFixed(1) : '0.0';
    const ifAttend = (((attendedClasses + 1) / (totalClasses + 1)) * 100).toFixed(1);
    const ifNotAttend = (((attendedClasses) / (totalClasses + 1)) * 100).toFixed(1);
    const daysShouldAttend = (attendancePercent < item.thresholdPercent)? (((0.75*totalClasses) - attendedClasses)/0.25) : 0;
    

    return (
      <View className="p-4 mb-2 bg-white shadow-lg shadow-zinc-300 rounded-lg w-full flex-row justify-start items-start gap-3">
        <View className="flex-col justify-start items-start pt-[14px]">
          <View className="flex-col justify-start items-start pt-[14px]">
            {classType === 'theoryClass' && <View className="p-[12px] rounded-lg bg-green-400"></View>}
            {classType === 'lab' && <View className="p-[12px] rounded-lg bg-red-400"></View>}
            {classType === 'other' && <View className="p-[12px] rounded-lg bg-purple-400"></View>}
          </View>
        </View>
        <View className="flex-1 bg-white p-4 flex-col justify-start">
          <Text className="font-rubik-bold text-[15px]">{name}</Text>

          <View className="flex flex-col justify-start gap-1">
            <Text className="text-sm font-rubik-medium text-gray-500">by: {faculty}</Text>
           

            {Object.entries(item.schedule).map(([day, slots] : [string, any[]]) => (
              <View key={day} className="mt-1">
                <Text className="text-sm font-rubik-medium text-gray-600">{day}:</Text>
                {slots.map((slot, i) => (
                  <Text key={i} className="text-sm font-rubik text-gray-500 ml-2">
                    ⏰ {slot.from} - {slot.to}
                  </Text>
                ))}
              </View>
            ))}
            
          </View>

          <View className="flex-row flex-wrap justify-between gap-2 mt-5 mb-7 w-full">
            <View className="flex flex-col justify-center items-center p-2 w-[45%] rounded-md bg-green-100">
              <Text className="text-[20px] font-rubik-bold">{totalClasses}</Text>
              <Text className="text-sm font-rubik-medium">Classes</Text>
            </View>

            <View className="flex flex-col justify-center items-center p-2 w-[45%] rounded-md bg-green-100">
              <Text className="text-[20px] font-rubik-bold">{attendedClasses}</Text>
              <Text className="text-sm font-rubik-medium">Attended</Text>
            </View>

            <View className="flex flex-col justify-center items-center p-2 w-[45%] rounded-md bg-orange-100">
              <Text className="text-[20px] font-rubik-bold">{attendancePercent}%</Text>
              <Text className="text-sm font-rubik-medium">Attendence %</Text>
            </View>

            <View className="flex flex-col justify-center items-center p-2 w-[45%] rounded-md bg-orange-100">
              <Text className="text-[20px] font-rubik-bold">{missedClasses}</Text>
              <Text className="text-sm font-rubik-medium">Absent</Text>
            </View>
          </View>

          <View className="w-full p-4 bg-yellow-100 rounded-md flex flex-col justify-start gap-2">
            <Text className="font-rubik-bold text-[14px]">Smart Note</Text>
            {daysShouldAttend > 0?
              <Text className="font-rubik-medium text-[13px]">Your attendance % is below {item.thresholdPercent}%. To cross this threshold you would have to attend next {daysShouldAttend} classes continuosly.</Text> :
              <Text className="font-rubik-medium text-[13px]">Your attendance % is already above {item.thresholdPercent}%, you don't need my advice at this point.</Text>
            }
            
          </View>

          <View className="flex-row justify-between flex-wrap gap-4 mt-7">
            <TouchableOpacity className='bg-red-400 shadow-lg shadow-zinc-300 rounded-md w-[45%] py-4'
            onPress={() => {
                  setPendingDelete({ subjectId: item.id });
                  setDeleteModalVisible(true);
                }}>
                <View className='flex flex-row items-center justify-center gap-5'>
                    <Text className='text-md font-rubik-medium text-white'>Delete</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity className='bg-gray-400 shadow-lg shadow-zinc-300 rounded-md w-[45%] py-4'
            onPress={() => router.push(`/(root)/editsubject/${item.id}`)}>
                <View className='flex flex-row items-center justify-center gap-5'>
                    <Text className='text-md font-rubik-medium text-white'>Edit</Text>
                </View>
            </TouchableOpacity>
          </View>

        </View>
      </View>
      
    );
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;
  }

  
  return (
    <SafeAreaView className="h-full w-full bg-white">
          <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full h-full">
            <View className="w-full flex-col justify-start items-start p-4 mb-40">
              <View className="flex  flex-row items-center justify-between mt-5 w-full mb-3">
                  <View className="flex flex-row items-center">
                    <Image
                      source={icons.edit}
                      className="size-10 rounded-full mr-1"
                    />
    
                    <View className="flex flex-col items-start ml-2 justify-center">
                      <Text className="text-xs font-rubik text-black-100">
                        Manage
                      </Text>
                      <Text className="text-base font-rubik-medium text-black-300">
                        Subjects
                      </Text>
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
    
              <View className="w-full flex flex-row justify-start gap-6 items-center mt-10 mb-10">
                <TouchableOpacity className='bg-black shadow-md shadow-zinc-300 rounded-full w-full py-4' onPress={() => router.push('/(root)/add-subject')}>
                  <View className='flex flex-row items-center justify-center gap-5'>
                      <Image
                          source={icons.edit}
                          className='w-5 h-5'
                          resizeMode='contain'
                      />
                      <Text className='text-lg font-rubik-medium text-white'>Add New Subject</Text>
                  </View>
                </TouchableOpacity>
              </View>
    
              <View className="w-full flex flex-row justify-start gap-6 items-center mt-10">
                <View className="flex flex-row justify-start items-center gap-2">
                  <View className="p-[10px] rounded-lg bg-green-400"></View>
                  <Text className="font-rubik-medium text-[12px]">Theory Class</Text>
                </View>
    
                <View className="flex flex-row justify-start items-center gap-2">
                  <View className="p-[10px] rounded-lg bg-red-400"></View>
                  <Text className="font-rubik-medium text-[12px]">Lab</Text>
                </View>
    
                <View className="flex flex-row justify-start items-center gap-2">
                  <View className="p-[10px] rounded-lg bg-purple-400"></View>
                  <Text className="font-rubik-medium text-[12px]">Practical/Other</Text>
                </View>
              </View>
    
              
              <View className="w-full flex flex-col justify-start items-center mt-10">
                <FlatList
                className="w-full"
                  data={subjectsToday}
                  keyExtractor={(item) => item.id}
                  renderItem={renderSubject}
                  ListEmptyComponent={
                    <View className="w-full mt-10">
                      <Image source={images.noSubjectCow} className='w-full h-[200px] mt-[50px] mb-2' resizeMode='contain'/>
                      <Text className="font-rubik-medium text-[16px] text-center">YOU HAVEN'T ADDED ANY SUBJECT YET</Text>
                    </View>
                  }
                  showsVerticalScrollIndicator={false}
                />
              </View>
 
            </View>


            {/* Modal */}
            {/* onPress={() => setModalVisible(true)} */}
            <Modal
              visible={deleteModalVisible}
              transparent
              animationType="slide"
              onRequestClose={() => setDeleteModalVisible(false)}
            >
              <View className="flex-1 justify-center items-center bg-black/50">
                <View className="bg-white p-6 rounded-lg w-4/5 items-center">
                  <Text className="text-lg font-rubik-medium mb-4">Are you sure you want to delete this subject.</Text>
                  <View className="flex flex-row justify-evenly w-full mt-4">
                    <TouchableOpacity className='bg-red-400 shadow-lg shadow-zinc-300 rounded-md w-[45%] py-3'
                    onPress={() => setDeleteModalVisible(false)}>
                        <View className='flex flex-row items-center justify-center gap-5'>
                            <Text className='text-md font-rubik-medium text-white'>Cancel</Text>
                        </View>
                    </TouchableOpacity>
    
                    <TouchableOpacity className='bg-green-400 shadow-lg shadow-zinc-300 rounded-md w-[45%] py-3'
                    onPress={async () => {
                      if (pendingDelete) {
                        await deleteSubject(
                          pendingDelete.subjectId
                        );
                      }
                      setDeleteModalVisible(false);
                      setPendingDelete(null);
                    }}>
                        <View className='flex flex-row items-center justify-center gap-5'>
                            <Text className='text-md font-rubik-medium text-white'>Confirm</Text>
                        </View>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>


            <View className="w-full flex flex-row justify-center pb-[100px]">
              <Text className="w-full text-center font-rubik-medium text-gray-300 text-xl">Classprez by Acadable</Text>
            </View>
          </ScrollView>
        </SafeAreaView>
  );
};

export default SubjectsScreen;