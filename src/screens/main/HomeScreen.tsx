import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert,
  Platform,
  TextInput,
} from 'react-native';
import { Colors } from '../../constants/Colors';
import trainData from '../../data/trainData.json';
import * as Speech from 'expo-speech';
import { Train, Volume2, MapPin, ChevronRight, LogOut, Search, MessageSquare } from 'lucide-react-native';

const HomeScreen = ({ navigation }: any) => {
  const [selectedStation, setSelectedStation] = useState(trainData.stations[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [language, setLanguage] = useState<'KN' | 'EN'>('KN');

  const filteredStations = useMemo(() => {
    if (!searchQuery) return trainData.stations;
    return trainData.stations.filter((station) =>
      station.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const speakAnnouncement = (text: string) => {
    if (!text || text.trim() === '') {
      Alert.alert('Info', 'Announcement not available.');
      return;
    }

    Speech.isSpeakingAsync().then((isSpeaking) => {
      if (isSpeaking) {
        Speech.stop();
      }
      
      Speech.speak(text, {
        language: 'kn-IN',
        pitch: 1.0,
        rate: 0.85,
      });
    });
  };

  const getTranslation = (kn: string, en: string) => {
    return language === 'KN' ? kn : en;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>NAMMA PLATFORM</Text>
          <Text style={styles.headerSubtitle}>
            {getTranslation('ನಿಮ್ಮ ರೈಲು ಮಾರ್ಗದರ್ಶಿ', 'Your Railway Guide')}
          </Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity 
            style={styles.actionIcon}
            onPress={() => setLanguage(language === 'KN' ? 'EN' : 'KN')}
          >
            <Text style={styles.langText}>{language}</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionIcon}
            onPress={() => navigation.navigate('AiAssistant')}
          >
            <MessageSquare color={Colors.primary} size={22} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionIcon}
            onPress={() => navigation.replace('Auth')}
          >
            <LogOut color={Colors.error} size={22} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Station Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchLabel}>
          {getTranslation('ನಿಲ್ದಾಣವನ್ನು ಹುಡುಕಿ:', 'Search Station:')}
        </Text>
        <View style={styles.searchBox}>
          <Search color={Colors.primary} size={20} />
          <TextInput
            style={styles.searchInput}
            placeholder={getTranslation('ನಿಲ್ದಾಣದ ಹೆಸರು (e.g. Hubballi)...', 'Station name...')}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#999"
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Search Results (Stations) */}
        {searchQuery.length > 0 && (
          <View style={styles.resultsList}>
            {filteredStations.map((station) => (
              <TouchableOpacity 
                key={station.id} 
                style={styles.stationResult}
                onPress={() => {
                  setSelectedStation(station);
                  setSearchQuery('');
                }}
              >
                <MapPin color={Colors.primary} size={18} />
                <Text style={styles.resultText}>{station.name}</Text>
                <ChevronRight color={Colors.gray} size={16} />
              </TouchableOpacity>
            ))}
            {filteredStations.length === 0 && (
              <Text style={styles.noResultText}>No stations found.</Text>
            )}
          </View>
        )}

        {/* Selected Station Info */}
        <View style={styles.selectedHeader}>
          <View style={styles.stationBadge}>
            <MapPin color={Colors.white} size={20} />
            <Text style={styles.selectedStationName}>{selectedStation.name}</Text>
          </View>
        </View>

        {/* Trains List */}
        <View style={styles.trainsSection}>
          <Text style={styles.sectionTitle}>
            {getTranslation('ಮುಂದಿನ ರೈಲುಗಳು', 'Next Trains')}
          </Text>
          
          {selectedStation.trains.map((train) => (
            <View key={train.id} style={styles.trainCard}>
              <View style={styles.trainMainInfo}>
                <View style={styles.trainHeader}>
                  <View style={styles.iconCircle}>
                    <Train color={Colors.primary} size={22} />
                  </View>
                  <View style={{flex: 1}}>
                    <Text style={styles.trainName}>{train.name}</Text>
                    <Text style={styles.trainTime}>Time: {train.time}</Text>
                  </View>
                  <View style={styles.platformBadge}>
                    <Text style={styles.platformLabel}>PF</Text>
                    <Text style={styles.platformText}>{train.platform}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.actionButtons}>
                <TouchableOpacity 
                  style={styles.coachButton}
                  onPress={() => navigation.navigate('CoachLayout', { train })}
                >
                  <Text style={styles.coachButtonText}>
                    {getTranslation('ಕೋಚ್ ಲೇಔಟ್', 'Coach Layout')}
                  </Text>
                  <ChevronRight color={Colors.primary} size={18} />
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.helpButton}
                  onPress={() => speakAnnouncement(train.announcement)}
                >
                  <Volume2 color={Colors.white} size={20} />
                  <Text style={styles.helpButtonText}>Help</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.white,
    padding: 16,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray,
  },
  headerTitle: {
    color: Colors.primary,
    fontSize: 22,
    fontWeight: '900',
  },
  headerSubtitle: {
    color: Colors.darkGray,
    fontSize: 12,
    fontWeight: '700',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionIcon: {
    padding: 10,
    backgroundColor: Colors.background,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 44,
  },
  langText: {
    color: Colors.primary,
    fontWeight: '900',
    fontSize: 14,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray,
  },
  searchLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 52,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 10,
    fontSize: 16,
    color: Colors.black,
  },
  scrollContent: {
    padding: 16,
  },
  resultsList: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  stationResult: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray,
    gap: 12,
  },
  resultText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
  },
  noResultText: {
    padding: 20,
    textAlign: 'center',
    color: Colors.darkGray,
  },
  selectedHeader: {
    marginBottom: 20,
  },
  stationBadge: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  selectedStationName: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: '900',
  },
  trainsSection: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.black,
    marginBottom: 12,
  },
  trainCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.gray,
  },
  trainHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trainName: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.black,
  },
  trainTime: {
    fontSize: 13,
    color: Colors.darkGray,
  },
  platformBadge: {
    alignItems: 'center',
    backgroundColor: Colors.secondary,
    padding: 6,
    borderRadius: 8,
    minWidth: 40,
  },
  platformLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  platformText: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.black,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  coachButton: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  coachButtonText: {
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  helpButton: {
    flex: 0.8,
    backgroundColor: Colors.primary,
    padding: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  helpButtonText: {
    color: Colors.white,
    fontWeight: '700',
  },
});

export default HomeScreen;
