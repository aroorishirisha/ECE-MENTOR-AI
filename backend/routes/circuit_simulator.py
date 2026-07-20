"""Circuit Simulator routes for ECE Mentor AI."""

from flask import Blueprint, request, jsonify

circuit_bp = Blueprint('circuit', __name__)

# Mock circuits database
CIRCUITS = {}


@circuit_bp.route('/new', methods=['POST'])
def create_circuit():
    """Create a new circuit simulation."""
    data = request.get_json()
    
    circuit_id = f"circuit_{len(CIRCUITS)}"
    circuit = {
        'id': circuit_id,
        'name': data.get('name', 'Untitled Circuit'),
        'description': data.get('description', ''),
        'components': data.get('components', []),
        'connections': data.get('connections', []),
        'parameters': data.get('parameters', {}),
        'created_at': None
    }
    
    CIRCUITS[circuit_id] = circuit
    
    return jsonify(circuit), 201


@circuit_bp.route('/circuits/<circuit_id>', methods=['GET'])
def get_circuit(circuit_id):
    """Get circuit details."""
    circuit = CIRCUITS.get(circuit_id)
    
    if not circuit:
        return jsonify({'error': 'Circuit not found'}), 404
    
    return jsonify(circuit), 200


@circuit_bp.route('/circuits/<circuit_id>/simulate', methods=['POST'])
def simulate_circuit(circuit_id):
    """Run circuit simulation."""
    circuit = CIRCUITS.get(circuit_id)
    
    if not circuit:
        return jsonify({'error': 'Circuit not found'}), 404
    
    # Mock simulation results
    results = {
        'circuit_id': circuit_id,
        'status': 'success',
        'simulation_time': '0.5s',
        'outputs': {
            'voltage': 5.0,
            'current': 0.5,
            'power': 2.5
        },
        'waveforms': [
            {'signal': 'V_out', 'data': [1, 2, 3, 4, 5]},
            {'signal': 'I_total', 'data': [0.1, 0.2, 0.3, 0.4, 0.5]}
        ],
        'warnings': []
    }
    
    return jsonify(results), 200


@circuit_bp.route('/components', methods=['GET'])
def get_components():
    """Get available components library."""
    components = {
        'passive': [
            {'name': 'Resistor', 'symbol': 'R', 'properties': ['Resistance']},
            {'name': 'Capacitor', 'symbol': 'C', 'properties': ['Capacitance']},
            {'name': 'Inductor', 'symbol': 'L', 'properties': ['Inductance']}
        ],
        'active': [
            {'name': 'Op-Amp', 'symbol': 'U', 'properties': ['Gain']},
            {'name': 'Transistor', 'symbol': 'Q', 'properties': ['Beta']},
            {'name': 'Diode', 'symbol': 'D', 'properties': ['Forward Voltage']}
        ],
        'sources': [
            {'name': 'Voltage Source', 'symbol': 'V', 'properties': ['Voltage', 'Frequency']},
            {'name': 'Current Source', 'symbol': 'I', 'properties': ['Current']}
        ]
    }
    
    return jsonify(components), 200


@circuit_bp.route('/circuits/<circuit_id>/export', methods=['GET'])
def export_circuit(circuit_id):
    """Export circuit in various formats."""
    circuit = CIRCUITS.get(circuit_id)
    
    if not circuit:
        return jsonify({'error': 'Circuit not found'}), 404
    
    fmt = request.args.get('format', 'json')
    
    export_data = {
        'circuit_id': circuit_id,
        'format': fmt,
        'download_url': f'https://api.example.com/download/{circuit_id}.{fmt}',
        'file_size': '125 KB'
    }
    
    return jsonify(export_data), 200
