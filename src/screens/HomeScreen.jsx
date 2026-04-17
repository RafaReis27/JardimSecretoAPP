
import { StyleSheet,
  Text,
  View,
} from "react-native";

export default function HomeScreen() {
  

  return (
    <View>
        <Text style = {styles.bemvindo}>pet mon go </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bemvindo: {
    fontWeight: 'bold', 
  }
})