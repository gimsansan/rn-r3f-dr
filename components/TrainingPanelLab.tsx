import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

interface TrainingPanelLabProps {
  gameLogic: any;
  instrumentCount: number;
  setInstrumentCount: (count: number) => void;
  questionCount: number;
  setQuestionCount: (count: number) => void;
  onStartQuiz: () => void;
}

export const TrainingPanelLab: React.FC<TrainingPanelLabProps> = ({ 
  gameLogic, 
  instrumentCount, 
  setInstrumentCount, 
  questionCount, 
  setQuestionCount,
  onStartQuiz
}) => {
  const { gameState, round, score, maxRounds } = gameLogic;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>청능 훈련 랩</Text>
      
      {gameState === 'ready' || gameState === 'answered' || gameState === 'waitingForNextRound' ? (
        <View style={styles.settings}>
          {gameState === 'ready' && (
            <>
              <Text style={styles.label}>악기 수: {instrumentCount}</Text>
              <View style={styles.row}>
                {[2, 3, 4, 5].map(n => (
                  <TouchableOpacity key={n} onPress={() => setInstrumentCount(n)} style={[styles.btn, instrumentCount === n && styles.btnActive]}>
                    <Text style={styles.btnText}>{n}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              
              <Text style={styles.label}>문제 수: {questionCount}</Text>
              <View style={styles.row}>
                {[5, 10, 15, 20].map(n => (
                  <TouchableOpacity key={n} onPress={() => setQuestionCount(n)} style={[styles.btn, questionCount === n && styles.btnActive]}>
                    <Text style={styles.btnText}>{n}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={styles.startBtn} onPress={onStartQuiz}>
                <Text style={styles.startBtnText}>듣기연습 시작</Text>
              </TouchableOpacity>
            </>
          )}

          {gameState !== 'ready' && (
            <View style={styles.quizInfo}>
              <Text style={styles.roundText}>Round: {round} / {maxRounds}</Text>
              <Text style={styles.scoreText}>Score: {score}</Text>
              
              <TouchableOpacity style={styles.stopBtn} onPress={() => gameLogic.resetGameWithoutStarting()}>
                <Text style={styles.stopBtnText}>그만하기</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      ) : (
        <View style={styles.quizInfo}>
          <Text style={styles.roundText}>Round: {round} / {maxRounds}</Text>
          <Text style={styles.scoreText}>Score: {score}</Text>
          
          <TouchableOpacity style={styles.stopBtn} onPress={() => gameLogic.resetGameWithoutStarting()}>
            <Text style={styles.stopBtnText}>그만하기</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  settings: {
    backgroundColor: '#3e3e3e',
    padding: 15,
    borderRadius: 12,
  },
  label: {
    color: '#ccc',
    marginBottom: 8,
    marginTop: 10,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  btn: {
    backgroundColor: '#555',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  btnActive: {
    backgroundColor: COLORS.primary,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  startBtn: {
    backgroundColor: COLORS.green,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  startBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  quizInfo: {
    alignItems: 'center',
    backgroundColor: '#3e3e3e',
    padding: 20,
    borderRadius: 12,
  },
  roundText: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 10,
  },
  scoreText: {
    fontSize: 24,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  stopBtn: {
    backgroundColor: COLORS.error,
    padding: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  stopBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});
