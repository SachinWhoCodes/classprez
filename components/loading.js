import LottieView from 'lottie-react-native';
import { StyleSheet, View } from 'react-native';

const Loading = ({ size = 30 }) => {
    return (
        <View style={styles.container}>
            <LottieView
                style={{ height: size, width: size }}
                autoPlay
                loop
                source={require('../assets/animation/loading.json')}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
    },
});

export default Loading;