import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
  SectionList,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { datasource, getGradePoints } from './Data.js';

const Home = ({ navigation }) => {
  const [mydata, setMydata] = useState([]);
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedSemester, setSelectedSemester] = useState('All');

  const getData = async () => {
    let datastr = await AsyncStorage.getItem('gpadata');
    if (datastr != null) {
      let jsondata = JSON.parse(datastr);
      setMydata(jsondata);
    } else {
      setMydata(datasource);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getData();
    }, [])
  );

  const getFilteredSections = () => {
    let filteredSections = [];

    for (let i = 0; i < mydata.length; i++) {
      let section = mydata[i];
      let matchingItems = [];

      for (let j = 0; j < section.data.length; j++) {
        let item = section.data[j];
        let itemYear = item.year || 'Year 2';
        let itemSem = item.semester || 'Sem 1';

        let yearMatch = selectedYear === 'All' || itemYear === selectedYear;
        let semMatch = selectedSemester === 'All' || itemSem === selectedSemester;

        if (yearMatch && semMatch) {
          matchingItems.push({
            ...item,
            year: itemYear,
            semester: itemSem,
            originalIndex: j,
          });
        }
      }

      filteredSections.push({
        title: section.title,
        bgcolor: section.bgcolor,
        data: matchingItems,
      });
    }

    return filteredSections;
  };

  const filteredData = getFilteredSections();

  const calculateGPA = () => {
    let totalPoints = 0;
    let totalCredits = 0;
    let moduleCount = 0;

    for (let i = 0; i < filteredData.length; i++) {
      let sectionItems = filteredData[i].data;
      for (let j = 0; j < sectionItems.length; j++) {
        let item = sectionItems[j];
        let credits = Number(item.credits);
        let points = getGradePoints(item.grade);
        totalPoints = totalPoints + points * credits;
        totalCredits = totalCredits + credits;
        moduleCount = moduleCount + 1;
      }
    }

    if (totalCredits === 0) {
      Alert.alert('GPA Summary', 'No matching modules or credits to calculate GPA.');
      return;
    }

    let gpa = (totalPoints / totalCredits).toFixed(2);
    let filterLabel = selectedYear + ' • ' + selectedSemester;
    Alert.alert(
      'GPA Summary (' + filterLabel + ')',
      'Modules: ' +
        moduleCount +
        '\nTotal Credits: ' +
        totalCredits +
        '\nWeighted GPA: ' +
        gpa +
        ' / 4.00'
    );
  };

  const renderItem = ({ item, section }) => {
    return (
      <TouchableOpacity
        style={styles.itemCard}
        onPress={() => {
          navigation.navigate('Edit', {
            index: item.originalIndex,
            type: section.title,
            code: item.code,
            name: item.name,
            credits: String(item.credits),
            grade: item.grade,
            year: item.year,
            semester: item.semester,
            datastring: JSON.stringify(mydata),
          });
        }}
      >
        <View style={styles.itemRow}>
          <View>
            <Text style={styles.codeText}>{item.code}</Text>
            <Text style={styles.nameText}>{item.name}</Text>
            <Text style={styles.metaText}>
              {item.year} • {item.semester}
            </Text>
          </View>
          <View style={styles.rightMeta}>
            <Text style={styles.gradeText}>Grade: {item.grade}</Text>
            <Text style={styles.creditText}>{item.credits} CU</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar />
      <Text style={styles.title}>GPA Calculator</Text>

      <View style={styles.buttonRow}>
        <View style={styles.buttonBox}>
          <Button
            title="Add Module"
            onPress={() => {
              navigation.navigate('Add', { datastring: JSON.stringify(mydata) });
            }}
          />
        </View>
        <View style={styles.buttonBox}>
          <Button title="Calculate GPA" onPress={calculateGPA} />
        </View>
      </View>

      <View style={styles.filterRow}>
        <View style={styles.filterBox}>
          <Text style={styles.filterLabel}>Year:</Text>
          <Picker
            selectedValue={selectedYear}
            onValueChange={(value) => setSelectedYear(value)}
          >
            <Picker.Item label="All Years" value="All" />
            <Picker.Item label="Year 1" value="Year 1" />
            <Picker.Item label="Year 2" value="Year 2" />
            <Picker.Item label="Year 3" value="Year 3" />
          </Picker>
        </View>

        <View style={styles.filterBox}>
          <Text style={styles.filterLabel}>Semester:</Text>
          <Picker
            selectedValue={selectedSemester}
            onValueChange={(value) => setSelectedSemester(value)}
          >
            <Picker.Item label="All Sems" value="All" />
            <Picker.Item label="Sem 1" value="Sem 1" />
            <Picker.Item label="Sem 2" value="Sem 2" />
          </Picker>
        </View>
      </View>

      <SectionList
        sections={filteredData}
        renderItem={renderItem}
        keyExtractor={(item, index) => item.code + '-' + index}
        renderSectionHeader={({ section: { title, bgcolor } }) => (
          <Text style={[styles.headerText, { backgroundColor: bgcolor }]}>{title}</Text>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
    paddingHorizontal: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  buttonBox: {
    flex: 1,
    marginHorizontal: 4,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  filterBox: {
    flex: 1,
    marginHorizontal: 4,
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    padding: 8,
    marginTop: 8,
  },
  itemCard: {
    borderWidth: 1,
    borderColor: '#cccccc',
    padding: 10,
    marginVertical: 4,
    backgroundColor: '#ffffff',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  codeText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  nameText: {
    fontSize: 14,
    color: '#444444',
  },
  metaText: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  rightMeta: {
    alignItems: 'flex-end',
  },
  gradeText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  creditText: {
    fontSize: 13,
    color: '#444444',
  },
});

export default Home;