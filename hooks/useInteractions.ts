import { useCallback } from 'react';

const useInteractions = () => {
    const triggerVibration = useCallback(() => {
        if (typeof window !== 'undefined' && window.navigator && 'vibrate' in window.navigator) {
            // Eine kurze, subtile Vibration für Benutzerinteraktionen.
            window.navigator.vibrate(50); 
        }
    }, []);

    // Diese Funktion wird für allgemeine Tastendrücke aufgerufen.
    const handlePress = useCallback(() => {
        triggerVibration();
    }, [triggerVibration]);

    // Diese Funktion wird für erfolgreiche Phasenübergänge aufgerufen.
    // Aus strukturellen Gründen beibehalten, hat aber derzeit keine Aktion.
    // Ein anderes Vibrationsmuster könnte hier in Zukunft hinzugefügt werden.
    const handleSuccess = useCallback(() => {
        // Kein Audio und keine spezifische "Erfolgs"-Vibration angefordert.
    }, []);

    return { handlePress, handleSuccess };
};

export default useInteractions;
