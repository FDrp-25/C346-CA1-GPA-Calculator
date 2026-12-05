import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  Alert,
  StatusBar,
  ScrollView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Add = ({ navigation, route }) => {
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState('Core Modules');
  const [credits, setCredits] = useState('4');
  const [grade, setGrade] = useState('A');
  const [year, setYear] = useState('Year 2');
  const [semester, setSemester] = useState('Sem 1');

  const setData = async (value) => {
    await AsyncStorage.setItem('gpadata', value);
    navigation.navigate('Home');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar />
      <Text style={styles.title}>Add Module</Text>

      <Text style={styles.label}>Module Code:</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. C346"
        value={code}
        onChangeText={(text) => setCode(text)}
      />

      <Text style={styles.label}>Module Name:</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Mobile App Development"
        value={name}
        onChangeText={(text) => setName(text)}
      />

      <Text style={styles.label}>Section:</Text>
      <Picker
        selectedValue={type}
        onValueChange={(value) => setType(value)}
      >
        <Picker.Item label="Core Modules" value="Core Modules" />
        <Picker.Item label="General / Electives" value="General / Electives" />
      </Picker>

      <Text style={styles.label}>Year:</Text>
      <Picker
        selectedValue={year}
        onValueChange={(value) => setYear(value)}
      >
        <Picker.Item label="Year 1" value="Year 1" />
        <Picker.Item label="Year 2" value="Year 2" />
        <Picker.Item label="Year 3" value="Year 3" />
      </Picker>

      <Text style={styles.label}>Semester:</Text>
      <Picker
        selectedValue={semester}
        onValueChange={(value) => setSemester(value)}
      >
        <Picker.Item label="Sem 1" value="Sem 1" />
        <Picker.Item label="Sem 2" value="Sem 2" />
      </Picker>

      <Text style={styles.label}>Credit Units:</Text>
      <Picker
        selectedValue={credits}
        onValueChange={(value) => setCredits(value)}
      >
        <Picker.Item label="4 Credits" value="4" />
        <Picker.Item label="3 Credits" value="3" />
        <Picker.Item label="2 Credits" value="2" />
        <Picker.Item label="1 Credit" value="1" />
      </Picker>

      <Text style={styles.label}>Grade:</Text>
      <Picker
        selectedValue={grade}
        onValueChange={(value) => setGrade(value)}
      >
        <Picker.Item label="A" value="A" />
        <Picker.Item label="B+" value="B+" />
        <Picker.Item label="B" value="B" />
        <Picker.Item label="C+" value="C+" />
        <Picker.Item label="C" value="C" />
        <Picker.Item label="D+" value="D+" />
        <Picker.Item label="D" value="D" />
        <Picker.Item label="F" value="F" />
      </Picker>

      <View style={styles.buttonBox}>
        <Button
          title="Submit"
          onPress={() => {
            if (code.trim() === '' || name.trim() === '') {
              Alert.alert('Missing Info', 'Please enter both module code and module name.');
              return;
            }

            let mydata = JSON.parse(route.params.datastring);
            let newItem = {
              code: code.trim(),
              name: name.trim(),
              credits: Number(credits),
              grade: grade,
              year: year,
              semester: semester,
            };

            let indexnum = type === 'Core Modules' ? 0 : 1;

            mydata[indexnum].data.push(newItem);
            setData(JSON.stringify(mydata));
          }}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
    paddingHorizontal: 14,
  },
  content: {
    paddingBottom: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 14,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#888888',
    padding: 8,
    marginTop: 4,
    backgroundColor: '#ffffff',
  },
  buttonBox: {
    marginTop: 16,
  },
});

export default Add;