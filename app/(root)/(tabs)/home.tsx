import icons from "@/constants/icons";
import images from "@/constants/images";
import { AuthContext, useAuth } from "@/context/authContext";
import { db } from "@/firebaseConfig";
import { format } from 'date-fns';
import { router } from "expo-router";
import { getAuth } from "firebase/auth";
import { collection, doc, getDoc, getDocs, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import React, { useContext, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';


const Home = () => {
  const { isAuthenticated } = useAuth();
  const { user } = useContext(AuthContext);
  const [subjectsToday, setSubjectsToday] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [pendingAttendance, setPendingAttendance] = useState(null);


  const todayName = format(new Date(), 'EEEE'); // e.g., "Tuesday"

  console.log(isAuthenticated);


  useEffect(() => {
    if(isAuthenticated === undefined){
      router.back();
    }
  }, [])

  useEffect(() => {
    if(isAuthenticated === undefined){
      router.replace('/(auth)/welcome');
    }
  }, [isAuthenticated])

  const fetchSubjects = async () => {
      try {
        const snapshot = await getDocs(collection(db, `users/${user.userId}/subjects`));
        const todaySubjects = [];
        const todayDate = new Date().toISOString().split("T")[0]; // 'YYYY-MM-DD'

        for (const subjectDoc of snapshot.docs) {
          const data = subjectDoc.data();
          const daySchedule = data.schedule?.[todayName];

          if (!daySchedule || !Array.isArray(daySchedule)) continue;

          const subjectId = subjectDoc.id;
          const todaySlotsWithStatus = [];

          for (let index = 0; index < daySchedule.length; index++) {
            const slot = daySchedule[index];
            const attendanceDocId = `${todayDate}_${index}`;
            const attendanceRef = doc(
              db,
              `users/${user.userId}/subjects/${subjectId}/attendance/${attendanceDocId}`
            );

            const attendanceSnap = await getDoc(attendanceRef);

            todaySlotsWithStatus.push({
              ...slot,
              slotIndex: index,
              status: attendanceSnap.exists() ? attendanceSnap.data().status : null
            });
          }

          todaySubjects.push({
            id: subjectId,
            ...data,
            todaySlots: todaySlotsWithStatus
          });
        }

        // Sort by first slot time
        const sorted = todaySubjects.sort((a, b) => {
          const getTime = time => parseInt(time?.from.replace(':', '') || '0000');
          return getTime(a.todaySlots[0]) - getTime(b.todaySlots[0]);
        });

        setSubjectsToday(sorted);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchSubjects();
  }, []);

  // if (loading) {
  //   return (
  //     <View className="flex-1 justify-center items-center bg-white">
  //       <ActivityIndicator size="large" color="#0000ff" />
  //       <Text className="mt-2 text-gray-700">Loading rooms...</Text>
  //     </View>
  //   );
  // }

  const items = [
  { id: "1", title: "Item One" },
  { id: "2", title: "Item Two" },
  { id: "3", title: "Item Three" },
  { id: "4", title: "Item One" },
  { id: "5", title: "Item Two" },
  { id: "6", title: "Item Three" },
  { id: "7", title: "Item One" },
  { id: "8", title: "Item Two" },
  { id: "9", title: "Item Three" },
];

const markAttendance = async (subjectId, slotIndex, status) => {
  const auth = getAuth();
  const userId = user.userId;
  const today = new Date().toISOString().split('T')[0]; // 'yyyy-mm-dd'
  const attendanceDocId = `${today}_${slotIndex}`;

  const attendanceRef = doc(db, 'users', userId, 'subjects', subjectId, 'attendance', attendanceDocId);
  const subjectRef = doc(db, 'users', userId, 'subjects', subjectId);

  // First, check if attendance already marked for this slot
  const existing = await getDoc(attendanceRef);
  if (existing.exists()) {
    alert('Attendance already marked for this class.');
    return;
  }

  // Step 1: Record attendance
  await setDoc(attendanceRef, {
    status,
    timestamp: serverTimestamp()
  });

  // Step 2: Fetch current subject data
  const subjectSnap = await getDoc(subjectRef);
  if (!subjectSnap.exists()) {
    alert('Subject not found.');
    return;
  }

  const subjectData = subjectSnap.data();
  let { totalClasses = 0, attendedClasses = 0 } = subjectData;

  // Step 3: Update counters based on status
  if (status === 'Attended') {
    totalClasses += 1;
    attendedClasses += 1;
  } else if (status === 'Missed') {
    totalClasses += 1;
  }

  // Step 4: Update subject document
  await updateDoc(subjectRef, {
    totalClasses,
    attendedClasses
  });
  fetchSubjects();
  alert(`Marked as ${status}.`);
};

  const renderSubject = ({ item }) => {
    const { name, faculty, totalClasses, attendedClasses, classType = {} } = item;
    const missedClasses = totalClasses - attendedClasses;
    const attendancePercent = totalClasses > 0 ? ((attendedClasses / totalClasses) * 100).toFixed(1) : '0.0';
    const ifAttend = (((attendedClasses + 1) / (totalClasses + 1)) * 100).toFixed(1);
    const ifNotAttend = (((attendedClasses + 0) / (totalClasses + 1)) * 100).toFixed(1);

    // const userId = user.userId;
    // const today = new Date().toISOString().split('T')[0]; // 'yyyy-mm-dd'
    // const attendanceDocId = `${today}_0`;
    // if(attendance[attendanceDocId]){
    //   console.log(attendance[attendanceDocId]);
    // }


    // console.log(ifNotAttend);
    return (
      <View className="p-4 mb-2 bg-white shadow-lg shadow-zinc-300 rounded-lg w-full flex-row justify-start items-start gap-3">
        <View className="flex-col justify-start items-start pt-[14px]">
          {classType === 'theoryClass' && <View className="p-[12px] rounded-lg bg-green-400"></View>}
          {classType === 'lab' && <View className="p-[12px] rounded-lg bg-red-400"></View>}
          {classType === 'other' && <View className="p-[12px] rounded-lg bg-purple-400"></View>}
        </View>
        <View className="flex-1 bg-white p-4 flex-col justify-start">
          <Text className="font-rubik-bold text-[15px]">{name}</Text>
          <Text className="text-sm font-rubik-medium text-gray-500">by: {faculty}</Text>

          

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


          <View className="flex flex-col justify-start gap-2 ">
            {item.todaySlots.map((slot, i) => (
            <View className="w-full flex flex-col" key={i}>

              <View className="w-full p-4 bg-gray-100 rounded-md flex flex-col justify-start gap-2 mb-6">
                <Text className="font-rubik-bold text-[14px]">Smart Note</Text>
                {slot.status?
                <Text className="font-rubik-medium text-[13px]">If you attend next class, your attendance will be {ifAttend}% and if you miss next class of this subject then it will be {ifNotAttend}%.</Text>:
                <Text className="font-rubik-medium text-[13px]">If you attend today's class, your attendance will be {ifAttend}% and if you miss this class then it will be {ifNotAttend}%.</Text>}
                
              </View>

              <Text  className="text-sm mb-2 font-rubik-medium text-gray-500">Class Time: {slot.from} to {slot.to}</Text>
              
              {slot.status? 
              <View className="px-2 py-1 bg-yellow-100 rounded-md mt-2">
                <Text className="font-rubik-medium text-md">You marked this class as {slot.status}</Text>
              </View>
              :
              <View className="flex-row justify-between flex-wrap gap-4 mt-7">
                <TouchableOpacity className='bg-green-400 shadow-lg shadow-zinc-300 rounded-md w-[45%] py-4'
                onPress={() => {
                  setPendingAttendance({ subjectId: item.id, slotIndex: i, status: 'Attended' });
                  setModalVisible(true);
                }}>
                    <View className='flex flex-row items-center justify-center gap-5'>
                        <Text className='text-md font-rubik-medium text-white'>Attended</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity className='bg-red-400 shadow-lg shadow-zinc-300 rounded-md w-[45%] py-4'
                onPress={() => {
                  setPendingAttendance({ subjectId: item.id, slotIndex: i, status: 'Missed' });
                  setModalVisible(true);
                }}>
                    <View className='flex flex-row items-center justify-center gap-5'>
                        <Text className='text-md font-rubik-medium text-white'>Missed</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity className='bg-yellow-400 shadow-lg shadow-zinc-300 rounded-md w-[45%] py-4'
                onPress={() => {
                  setPendingAttendance({ subjectId: item.id, slotIndex: i, status: 'Cancelled' });
                  setModalVisible(true);
                }}>
                    <View className='flex flex-row items-center justify-center gap-5'>
                        <Text className='text-md font-rubik-medium text-white'>Cancelled</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity className='bg-blue-400 shadow-lg shadow-zinc-300 rounded-md w-[45%] py-4'
                onPress={() => {
                  setPendingAttendance({ subjectId: item.id, slotIndex: i, status: 'Replaced' });
                  setModalVisible(true);
                }}>
                    <View className='flex flex-row items-center justify-center gap-5'>
                        <Text className='text-md font-rubik-medium text-white'>Replaced</Text>
                    </View>
                </TouchableOpacity>

              </View>
              }
            </View>
            ))}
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
                  source={icons.person}
                  className="size-10 rounded-full mr-1"
                />

                <View className="flex flex-col items-start ml-2 justify-center">
                  <Text className="text-xs font-rubik text-black-100">
                    It's {todayName}!
                  </Text>
                  <Text className="text-base font-rubik-medium text-black-300">
                    {user.username || "Buddy"}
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

          <View className="w-full flex flex-row justify-start gap-6 items-center mt-10">
            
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
                  <Image source={images.swagCow} className='w-full h-[400px]' resizeMode='contain'/>
                  <Image source={images.noSubjectCow} className='w-full h-[200px] mt-[50px] mb-2' resizeMode='contain'/>
                  <Text className="font-rubik-medium text-[16px] text-center">OR YOU HAVEN'T ADDED THAT SUBJECT</Text>
                  <TouchableOpacity className='bg-black shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-5' onPress={() => router.push('/(root)/(tabs)/subjects')}>
                    <View className='flex flex-row items-center justify-center gap-5'>
                        <Image
                            source={icons.edit}
                            className='w-5 h-5'
                            resizeMode='contain'
                        />
                        <Text className='text-lg font-rubik-medium text-white'>Manage Subjects</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              }
              showsVerticalScrollIndicator={false}
            />
          </View>
          


        </View>

        {/* Modal */}
        {/* onPress={() => setModalVisible(true)} */}
        <Modal
          visible={modalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}
        >
          <View className="flex-1 justify-center items-center bg-black/50">
            <View className="bg-white p-6 rounded-lg w-4/5 items-center">
              <Text className="text-lg font-rubik-medium mb-4">Are you sure you want to mark this attendance as {pendingAttendance? pendingAttendance.status : "Marked"}</Text>
              <View className="flex flex-row justify-evenly w-full mt-4">
                <TouchableOpacity className='bg-red-400 shadow-lg shadow-zinc-300 rounded-md w-[45%] py-3'
                onPress={() => setModalVisible(false)}>
                    <View className='flex flex-row items-center justify-center gap-5'>
                        <Text className='text-md font-rubik-medium text-white'>Cancel</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity className='bg-green-400 shadow-lg shadow-zinc-300 rounded-md w-[45%] py-3'
                onPress={async () => {
                  if (pendingAttendance) {
                    await markAttendance(
                      pendingAttendance.subjectId,
                      pendingAttendance.slotIndex,
                      pendingAttendance.status
                    );
                  }
                  setModalVisible(false);
                  setPendingAttendance(null);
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

export default Home;
