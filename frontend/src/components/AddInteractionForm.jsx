import { useState } from 'react';
import api from '../api';

const AddInteractionForm = ({ onInteractionAdded }) => {
    const [formData, setFormData] = useState({
        customer_id: '',
        channel: 'chat',
        message: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/add-interaction', formData);
            setFormData({ customer_id: '', channel: 'chat', message: '' });
            if (onInteractionAdded) onInteractionAdded();
        } catch (error) {
            console.error('Error adding interaction:', error);
            alert('Failed to add interaction');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card h-full">
            <h3 className="card-title">Add Interaction</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Customer ID</label>
                    <input
                        type="text"
                        className="form-control"
                        value={formData.customer_id}
                        onChange={(e) => setFormData({ ...formData, customer_id: e.target.value })}
                        required
                        placeholder="e.g. CUST-123"
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Channel</label>
                    <select
                        className="form-control"
                        value={formData.channel}
                        onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
                    >
                        <option value="chat">Chat</option>
                        <option value="email">Email</option>
                        <option value="social media">Social</option>
                    </select>
                </div>
                <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea
                        className="form-control"
                        rows="4"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        placeholder="Interaction details..."
                    ></textarea>
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                    {loading ? 'Adding...' : 'Submit Interaction'}
                </button>
            </form>
        </div>
    );
};

export default AddInteractionForm;
