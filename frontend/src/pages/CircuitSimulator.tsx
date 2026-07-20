import React, { useState } from 'react';

const CircuitSimulator: React.FC = () => {
  const [simulating, setSimulating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSimulate = () => {
    setSimulating(true);
    setTimeout(() => {
      setResult({
        voltage: 5.0,
        current: 0.5,
        power: 2.5,
        status: 'success'
      });
      setSimulating(false);
    }, 2000);
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Circuit Simulator</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas Area */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <div className="bg-gray-100 h-96 rounded flex items-center justify-center border-2 border-gray-300">
            <p className="text-gray-600 text-center">Circuit Canvas Area<br/>(Drag components here)</p>
          </div>
          <button
            onClick={handleSimulate}
            disabled={simulating}
            className="mt-4 w-full px-6 py-2 bg-green-600 text-white font-semibold rounded hover:bg-green-700 disabled:bg-gray-400"
          >
            {simulating ? 'Simulating...' : 'Run Simulation'}
          </button>
        </div>

        {/* Components Sidebar */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Components</h3>
          <div className="space-y-2">
            {['Resistor', 'Capacitor', 'Op-Amp', 'Transistor', 'Diode', 'Voltage Source'].map((comp) => (
              <button
                key={comp}
                className="w-full text-left px-3 py-2 bg-blue-100 text-blue-800 rounded hover:bg-blue-200"
              >
                {comp}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {result && (
        <div className="mt-8 bg-green-50 border-2 border-green-300 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-800 mb-4">Simulation Results</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded text-center">
              <p className="text-gray-600">Voltage</p>
              <p className="text-2xl font-bold text-blue-600">{result.voltage}V</p>
            </div>
            <div className="bg-white p-4 rounded text-center">
              <p className="text-gray-600">Current</p>
              <p className="text-2xl font-bold text-blue-600">{result.current}A</p>
            </div>
            <div className="bg-white p-4 rounded text-center">
              <p className="text-gray-600">Power</p>
              <p className="text-2xl font-bold text-blue-600">{result.power}W</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CircuitSimulator;
