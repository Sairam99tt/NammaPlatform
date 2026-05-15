import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import { Colors } from '../../constants/Colors';
import { ArrowLeft, User, Info } from 'lucide-react-native';

const CoachLayoutScreen = ({ route, navigation }: any) => {
  const { train } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={Colors.white} size={28} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>{train.name}</Text>
          <Text style={styles.headerSubtitle}>Coach Sequence (ರೈಲು ಪೆಟ್ಟಿಗೆಗಳ ಕ್ರಮ)</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.instructionBox}>
          <Info color={Colors.primary} size={20} />
          <Text style={styles.instructionText}>
            Swipe left/right to see the full train layout. Find your coach position.
          </Text>
        </View>

        <Text style={styles.platformIndicator}>PLATFORM SIDE →</Text>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.coachContainer}
        >
          {train.coaches.map((coach: string, index: number) => {
            const isGeneral = coach.includes('General');
            const isLadies = coach.includes('Ladies');
            const isEngine = coach.includes('Engine');

            return (
              <View key={index} style={styles.coachWrapper}>
                <View style={[
                  styles.coachBox,
                  isEngine && styles.engineBox,
                  isGeneral && styles.generalBox,
                  isLadies && styles.ladiesBox,
                ]}>
                  {isLadies && <User color={Colors.white} size={20} />}
                  <Text style={[
                    styles.coachText,
                    (isGeneral || isLadies || isEngine) && styles.specialCoachText
                  ]}>
                    {coach}
                  </Text>
                </View>
                <View style={styles.wheelContainer}>
                  <View style={styles.wheel} />
                  <View style={styles.wheel} />
                </View>
                <Text style={styles.positionText}>Pos: {index + 1}</Text>
              </View>
            );
          })}
        </ScrollView>

        <View style={styles.legend}>
          <Text style={styles.legendTitle}>Legend:</Text>
          <View style={styles.legendRow}>
            <View style={[styles.legendSquare, styles.generalBox]} />
            <Text style={styles.legendText}>General (ಸಾಮಾನ್ಯ)</Text>
          </View>
          <View style={styles.legendRow}>
            <View style={[styles.legendSquare, styles.ladiesBox]} />
            <Text style={styles.legendText}>Ladies (ಮಹಿಳೆಯರು)</Text>
          </View>
          <View style={styles.legendRow}>
            <View style={[styles.legendSquare, styles.coachBox]} />
            <Text style={styles.legendText}>Reserved (ಕಾಯ್ದಿರಿಸಿದ)</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    backgroundColor: Colors.primary,
    padding: 20,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  headerTitleContainer: {
    flex: 1,
  },
  headerTitle: {
    color: Colors.secondary,
    fontSize: 20,
    fontWeight: '900',
  },
  headerSubtitle: {
    color: Colors.white,
    fontSize: 12,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  instructionBox: {
    backgroundColor: '#E8F0FE',
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 30,
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  platformIndicator: {
    textAlign: 'right',
    fontSize: 12,
    fontWeight: 'bold',
    color: '#999',
    marginBottom: 5,
  },
  coachContainer: {
    paddingVertical: 20,
    alignItems: 'flex-start',
    gap: 10,
  },
  coachWrapper: {
    alignItems: 'center',
    width: 100,
  },
  coachBox: {
    width: 90,
    height: 60,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#002266',
  },
  engineBox: {
    backgroundColor: '#333',
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
  generalBox: {
    backgroundColor: Colors.secondary,
    borderColor: Colors.primary,
  },
  ladiesBox: {
    backgroundColor: '#E91E63', // Pinkish for ladies
    borderColor: '#880E4F',
  },
  coachText: {
    color: Colors.white,
    fontWeight: '900',
    fontSize: 14,
    textAlign: 'center',
  },
  specialCoachText: {
    color: Colors.primary,
    fontSize: 12,
  },
  wheelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 60,
    marginTop: -5,
  },
  wheel: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#333',
  },
  positionText: {
    marginTop: 10,
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.darkGray,
  },
  legend: {
    marginTop: 40,
    padding: 15,
    backgroundColor: Colors.gray,
    borderRadius: 12,
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: Colors.primary,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 10,
  },
  legendSquare: {
    width: 20,
    height: 20,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 14,
    color: Colors.darkGray,
    fontWeight: '600',
  },
});

export default CoachLayoutScreen;
