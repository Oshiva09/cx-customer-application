import api from '../api';
import { Trash2 } from 'lucide-react';

const InteractionTable = ({ interactions, onInteractionDeleted, currentSentimentFilter, setSentimentFilter }) => {
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this interaction?')) {
            try {
                await api.delete(`/delete-interaction/${id}`);
                onInteractionDeleted();
            } catch (error) {
                console.error('Error deleting interaction:', error);
                alert('Failed to delete interaction');
            }
        }
    };

    const handleDeleteAll = async () => {
        if (interactions.length === 0) return;
        if (window.confirm('Are you absolutely sure you want to delete ALL interactions? This cannot be undone.')) {
            try {
                await api.delete('/delete-all-interactions');
                onInteractionDeleted(); // Reuse this to trigger a reload of interactions and analytics
            } catch (error) {
                console.error('Error deleting all interactions:', error);
                alert('Failed to delete all interactions');
            }
        }
    };

    const getSentimentBadge = (sentiment) => {
        switch (sentiment?.toUpperCase()) {
            case 'POSITIVE': return <span className="badge badge-positive">Positive</span>;
            case 'NEGATIVE': return <span className="badge badge-negative">Negative</span>;
            case 'NEUTRAL': return <span className="badge badge-neutral">Neutral</span>;
            default: return <span className="badge badge-neutral">{sentiment || 'N/A'}</span>;
        }
    };

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h3 className="card-title" style={{ marginBottom: 0 }}>Recent Interactions</h3>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button
                        className={`btn btn-outline ${currentSentimentFilter === 'ALL' ? 'active' : ''}`}
                        onClick={() => setSentimentFilter('ALL')}
                    >All</button>
                    <button
                        className={`btn btn-outline ${currentSentimentFilter === 'POSITIVE' ? 'active' : ''}`}
                        onClick={() => setSentimentFilter('POSITIVE')}
                    >Positive</button>
                    <button
                        className={`btn btn-outline ${currentSentimentFilter === 'NEGATIVE' ? 'active' : ''}`}
                        onClick={() => setSentimentFilter('NEGATIVE')}
                    >Negative</button>
                    <button
                        className={`btn btn-outline ${currentSentimentFilter === 'NEUTRAL' ? 'active' : ''}`}
                        onClick={() => setSentimentFilter('NEUTRAL')}
                    >Neutral</button>
                </div>
                <button
                    className="btn btn-danger"
                    onClick={handleDeleteAll}
                    disabled={interactions.length === 0}
                    style={{ marginLeft: 'auto' }}
                >
                    <Trash2 size={16} /> Delete All
                </button>
            </div>

            <div className="table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Customer ID</th>
                            <th>Channel</th>
                            <th>Message</th>
                            <th>Sentiment</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {interactions.length > 0 ? (
                            interactions.map((interaction) => (
                                <tr key={interaction.id}>
                                    <td style={{ fontWeight: 500 }}>{interaction.customer_id}</td>
                                    <td style={{ textTransform: 'capitalize' }}>{interaction.channel}</td>
                                    <td style={{ maxWidth: '400px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {interaction.message}
                                    </td>
                                    <td>{getSentimentBadge(interaction.sentiment)}</td>
                                    <td>
                                        <button
                                            className="btn btn-danger"
                                            style={{ padding: '0.35rem 0.6rem' }}
                                            onClick={() => handleDelete(interaction.id)}
                                            title="Delete Interaction"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
                                    No interactions found matching the current filters.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InteractionTable;
