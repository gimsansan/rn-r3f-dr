import React, { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { StarProvider } from './context/StarContext';
import { ClearProvider } from './context/ClearContext';
import { AudioManagerProvider, useAudioManager } from './context/AudioManager';
import { View, Text, StyleSheet } from 'react-native';
import * as ScreenOrientation from 'expo-screen-orientation';
import { Canvas } from '@react-three/fiber';
import { Drum3D } from './components/Drum3D';
import { DrumImage3D } from './components/DrumImage3D';
import { TrainingPanelLab } from './components/TrainingPanelLab';
import { useGameLogic } from './hooks/useDrumLogic';
import { DRUM_INSTRUMENTS } from './constants/drumSounds';

const GameContainer = () => {
  const [instrumentCount, setInstrumentCount] = useState(5);
  const [questionCount, setQuestionCount] = useState(5);
  const [countdown, setCountdown] = useState<number | null>(null);
  
  const audioManager = useAudioManager();

  const gameLogic = useGameLogic({
    questionCount,
    instrumentCount,
    onGameComplete: (score, max) => {
      alert(`게임 완료! 최종 점수: ${score}/${max}`);
    }
  });

  const handleStartQuiz = async () => {
    gameLogic.resetGame();
    // 3, 2, 1 카운트다운
    for (let i = 3; i > 0; i--) {
      setCountdown(i);
      await new Promise(r => setTimeout(r, 1000));
    }
    setCountdown(null);
    gameLogic.startPlaying();
  };

  // 퀴즈 진행 중일 때 정답 소리 재생
  useEffect(() => {
    if (gameLogic.gameState === 'playing' && gameLogic.currentInstrument) {
      audioManager.playSound(
        gameLogic.currentInstrument,
        DRUM_INSTRUMENTS[gameLogic.currentInstrument].sound
      );
    }
  }, [gameLogic.gameState, gameLogic.currentInstrument, audioManager]);

  const handleNotePress = (instrument: keyof typeof DRUM_INSTRUMENTS) => {
    if (gameLogic.gameState === 'playing') {
      gameLogic.handleAnswer(instrument);
      audioManager.playSound(instrument, DRUM_INSTRUMENTS[instrument].sound);
    } else if (gameLogic.gameState === 'ready') {
      // 자유 연습 모드
      audioManager.playSound(instrument, DRUM_INSTRUMENTS[instrument].sound);
    }
  };

  return (
    <View style={{ flex: 1, flexDirection: 'row' }}>
      {/* Left/Main R3F 3D Canvas Area */}
      <View style={{ flex: 1, backgroundColor: '#1e1e1e' }}>
        <Canvas dpr={[1, 1.5]}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 10, 5]} intensity={1.5} />
          <spotLight position={[-5, 10, -5]} intensity={0.8} />
          {/* <Drum3D instrumentCount={instrumentCount} onNotePress={handleNotePress} /> */}
          <React.Suspense fallback={null}>
            <DrumImage3D instrumentCount={instrumentCount} onNotePress={handleNotePress} />
          </React.Suspense>
        </Canvas>
        
        {/* Overlays */}
        {countdown !== null && (
          <View style={[StyleSheet.absoluteFill, styles.overlay]} pointerEvents="none">
            <Text style={styles.countdownText}>{countdown}</Text>
          </View>
        )}
        
        {gameLogic.showFeedback && (
          <View style={[StyleSheet.absoluteFill, styles.overlay]} pointerEvents="none">
             <Text style={[styles.feedbackText, gameLogic.feedbackMessage.includes('정답') ? styles.correct : styles.wrong]}>
               {gameLogic.feedbackMessage.includes('정답') ? '⭕' : '❌'}
             </Text>
          </View>
        )}
      </View>
      
      {/* Right Panel: TrainingPanelLab */}
      <View style={{ width: 350, backgroundColor: '#2e2e2e' }}>
        <TrainingPanelLab 
          gameLogic={gameLogic}
          instrumentCount={instrumentCount}
          setInstrumentCount={setInstrumentCount}
          questionCount={questionCount}
          setQuestionCount={setQuestionCount}
          onStartQuiz={handleStartQuiz}
        />
      </View>
    </View>
  );
};

export default function App() {
  useEffect(() => {
    // 5. 웹 호환성 주의 (Web Crash 방지)
    const lockOrientation = async () => {
      try {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
      } catch (e) {
        console.warn('Orientation lock is not supported on this platform (Web)', e);
      }
    };
    lockOrientation();
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StarProvider>
          <ClearProvider>
            <AudioManagerProvider>
              <GameContainer />
            </AudioManagerProvider>
          </ClearProvider>
        </StarProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  overlay: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  countdownText: { 
    fontSize: 120, 
    fontWeight: 'bold', 
    color: '#10b981',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
  },
  feedbackText: { 
    fontSize: 120, 
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
  },
  correct: { color: '#7cbd7e' },
  wrong: { color: '#F44336' }
});
