import { createAudioPlayer } from 'expo-audio';
import { createAuditedAudioPlayer } from '../../../utils/audio-auditor.util';

// Mantemos as variáveis fora do ciclo de vida do Hook para agirem globalmente
let globalMusicPlayer = null;
let currentGlobalSource = null;

export function useMusic() {
  const volumeMusica = 0.3;

  function startMusic(audioSource, loop = true) {
    try {
      if (currentGlobalSource === audioSource && globalMusicPlayer) {
        if (!globalMusicPlayer.playing) {
          globalMusicPlayer.play();
        }
        return;
      }

      if (globalMusicPlayer) {
        globalMusicPlayer.pause();
        globalMusicPlayer.release();
        globalMusicPlayer = null;
      }

      currentGlobalSource = audioSource;

      globalMusicPlayer = createAudioPlayer(audioSource);
      
      globalMusicPlayer.volume = volumeMusica;
      globalMusicPlayer.loop = loop;

      globalMusicPlayer.play();

    } catch (error) {
      console.log("Erro ao iniciar música de fundo:", error);
    }
  }

  function restartMusic(novoVolume) {
    if (globalMusicPlayer) {
      globalMusicPlayer.pause();
      globalMusicPlayer.volume = novoVolume / 10; 
      globalMusicPlayer.seekTo(0);
      globalMusicPlayer.play();
    }
  }

  function pauseMusic() {
    if (globalMusicPlayer) {
      globalMusicPlayer.pause();
    }
  }

  function resumeMusic() {
    if (globalMusicPlayer && !globalMusicPlayer.playing) {
      globalMusicPlayer.play();
    }
  }

  function stopMusic() {
    if (globalMusicPlayer) {
      globalMusicPlayer.pause();
      globalMusicPlayer.release();
      globalMusicPlayer = null;
      currentGlobalSource = null;
    }
  }

  return { 
    startMusic, 
    restartMusic, 
    pauseMusic, 
    resumeMusic,
    stopMusic 
  };
}