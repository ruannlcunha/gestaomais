import { createAudioPlayer } from 'expo-audio';
import { createAuditedAudioPlayer } from '../../../utils/audio-auditor.util';

export function useSound() {
    const effectVolume = 0.5;

    function playSound(audioSource) {
        if (!audioSource) return;
        try {
            const player = createAudioPlayer(audioSource);
            if (!player) return;

            player.volume = effectVolume;
            player.seekTo(0);
            player.play();

            player.addListener('playbackStatusUpdate', (status) => {
                const isFinished = status && (
                    status.didJustFinish ||
                    status.status === 'finished' ||
                    player.isFinished === true
                );

                if (isFinished) {
                    player.release();
                }
            });

        } catch (error) {
            console.log("Erro ao reproduzir som dinâmico:", error);
        }
    }

    return {
        playSound,
    };
}