importScripts('./SynergyStandardModel.js');

// Instantiate the model and the global instance for internal calls
const sy = new SynergyStandardModel();

self.onmessage = function(e) {
    const { messageType, payload } = e.data;

    if (messageType === 'CALCULATE_PATH') {
        const { iterations, scaleFactor } = payload;

        // Simulate progress for the loading bar
        self.postMessage({ messageType: 'PROGRESS', payload: 0 });

        const points = sy.calculatePath(iterations, scaleFactor);

        // Final completion message
        self.postMessage({ messageType: 'PROGRESS', payload: 100 });
        self.postMessage({ messageType: 'RESULT', payload: points });
    }
};
