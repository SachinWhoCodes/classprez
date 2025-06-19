import { Link } from "expo-router";
import { Text, View } from "react-native";
// import "./global.css";

export default function Index() {
  return (
    <View className="bg-slate-400">
      <Text className="text-red-700">Edidftsdf sdf app/index.tsx to edit this screen.</Text>
      <Link href="/sign-in">hi</Link>
    </View>
  );
}
