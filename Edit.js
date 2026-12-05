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
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SECTIONS = ['Core Modules', 'General / Electives'];
const YEARS = ['Year 1', 'Year 2', 'Year 3'];
const SEMESTERS = ['Sem 1', 'Sem 2'];
const CREDITS = ['4', '3', '2', '1'];
const GRADES = ['A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F'];

const Edit = ({ navigation, route }) => {
  const params = route.params || {};

  const [code, setCode] = useState(params.code ? String(params.code) : '');
  const [name, setName] = useState(params.name ? String(params.name) : '');
  const [type, setType] = useState(
    params.type === 'General / Electives' ? 'General / Electives' : 'Core Modules'
  );
  const [credits, setCredits] = useState(
    params.credits !== undefined && params.credits !== null ? String(params.credits) : '4'
  );
  const [grade, setGrade] = useState(params.grade ? String(params.grade) : 'A');
  const [year, setYear] = useState(params.year ? String(params.year) : 'Year 2');
  const [semester, setSemester] = useState(
    params.semester ? String(params.semester) : 'Sem 1'
  );

  const saveAndReturn = async (updatedList) => {
    await AsyncStorage.setItem('gpadata', JSON.stringify(updatedList));
    navigation.navigate('Home');
  };

  const handleSave = async () => {
    if (code.trim() === '' || name.trim() === '') {
      Alert.alert('Missing Info', 'Please enter both module code and module name.');
      return;
    }

    let mydata;
    try {
      mydata = JSON.parse(params.datastring);
    } catch (e) {
      Alert.alert('Error', 'Could not read module list.');
      return;
    }

    const oldSectionIdx = params.type === 'General / Electives' ? 1 : 0;
    const newSectionIdx = type === 'General / Electives' ? 1 : 0;

    let itemIdx = -1;
    if (
      typeof params.index === 'number' &&
      mydata[oldSectionIdx] &&
      mydata[oldSectionIdx].data[params.index]
    ) {
      itemIdx = params.index;
    } else if (mydata[oldSectionIdx]) {
      itemIdx = mydata[oldSectionIdx].data.findIndex(
        (item) => item.code === params.code && item.name === params.name
      );
    }

    const updatedItem = {
      code: code.trim(),
      name: name.trim(),
      credits: Number(credits),
      grade: grade,
      year: year,
      semester: semester,
    };

    if (itemIdx !== -1) {
      if (oldSectionIdx === newSectionIdx) {
        mydata[oldSectionIdx].data[itemIdx] = updatedItem;
      } else {
        mydata[oldSectionIdx].data.splice(itemIdx, 1);
        mydata[newSectionIdx].data.push(updatedItem);
      }
    } else {
      mydata[newSectionIdx].data.push(updatedItem);
    }

    await saveAndReturn(mydata);
  };

  const handleDelete = () => {
    let mydata;
    try {
      mydata = JSON.parse(params.datastring);
    } catch (e) {
      Alert.alert('Error', 'Could not read module list.');
      return;
    }

    const sectionIdx = params.type === 'General / Electives' ? 1 : 0;
    let itemIdx = -1;

    if (
      typeof params.index === 'number' &&
      mydata[sectionIdx] &&
      mydata[sectionIdx].data[params.index]
    ) {
      itemIdx = params.index;
    } else if (mydata[sectionIdx]) {
      itemIdx = mydata[sectionIdx].data.findIndex(
        (item) => item.code === params.code && item.name === params.name
      );
    }

    Alert.alert('Are you sure?', 'Delete this module?', [
      {
        text: 'Yes',
        onPress: async () => {
          if (itemIdx !== -1 && mydata[sectionIdx]) {
            mydata[sectionIdx].data.splice(itemIdx, 1);
          }
          await saveAndReturn(mydata);
        },
      },
      { text: 'No' },
    ]);
  };

  const renderOptions = (options, selectedValue, onSelect, suffix = '') => (
    <View style={styles.optionWrap}>
      {options.map((opt) => {
        const active = selectedValue === opt;
        return (
          <TouchableOpacity
            key={opt}
            style={[styles.optionBtn, active && styles.optionBtnActive]}
            onPress={() => onSelect(opt)}
          >
            <Text style={[styles.optionText, active && styles.optionTextActive]}>
              {opt}
              {suffix}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar />
      <Text style={styles.title}>Edit Module</Text>

      <Text style={styles.label}>Module Code:</Text>
      <TextInput style={styles.input} value={code} onChangeText={setCode} />

      <Text style={styles.label}>Module Name:</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Section:</Text>
      {renderOptions(SECTIONS, type, setType)}

      <Text style={styles.label}>Year:</Text>
      {renderOptions(YEARS, year, setYear)}

      <Text style={styles.label}>Semester:</Text>
      {renderOptions(SEMESTERS, semester, setSemester)}

      <Text style={styles.label}>Credit Units:</Text>
      {renderOptions(CREDITS, credits, setCredits, ' CU')}

      <Text style={styles.label}>Grade:</Text>
      {renderOptions(GRADES, grade, setGrade)}

      <View style={styles.buttonRow}>
        <View style={styles.buttonBox}>
          <Button title="Save" onPress={handleSave} />
        </View>
        <View style={styles.buttonBox}>
          <Button title="Delete" color="red" onPress={handleDelete} />
        </View>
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
    paddingBottom: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 14,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#888888',
    padding: 8,
    marginTop: 4,
    backgroundColor: '#ffffff',
  },
  optionWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
  },
  optionBtn: {
    borderWidth: 1,
    borderColor: '#888888',
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginRight: 6,
    marginBottom: 6,
    backgroundColor: '#ffffff',
    borderRadius: 4,
  },
  optionBtnActive: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  optionText: {
    fontSize: 13,
    color: '#222222',
  },
  optionTextActive: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  buttonBox: {
    flex: 1,
    marginHorizontal: 4,
  },
});

export default Edit;