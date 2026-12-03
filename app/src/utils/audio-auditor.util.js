import { createAudioPlayer } from 'expo-audio';

// Contador global em memória JS para monitorar o pool nativo
let activeAudioCount = 0;

export function createAuditedAudioPlayer(source) {
    if (!source) return null;

    // Incrementar o contador ao criar uma nova alocação nativa
    activeAudioCount++;
    const currentId = activeAudioCount;
    
    console.log(`🔊 [EXPO-AUDIO CRIADO] Player #${currentId} instanciado (${source}). Ativos no pool nativo: ${activeAudioCount}`);

    // Cria o player original da biblioteca
    const player = createAudioPlayer(source);

    // Salva o método original de liberação de memória
    const originalRelease = player.release.bind(player);

    // Sobrescreve o método release para interceptar e decrementar o auditor
    player.release = () => {
        try {
            originalRelease();
        } finally {
            activeAudioCount--;
            console.log(`🗑️ [EXPO-AUDIO LIBERADO] Player #${currentId} destruído (.release()). Ativos no pool nativo: ${activeAudioCount}`);
        }
    };

    return player;
}

export function getActiveAudioCount() {
    return activeAudioCount;
}