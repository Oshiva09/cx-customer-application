import { useState, useEffect, useCallback } from 'react';
import { Activity, Users } from 'lucide-react';
import api from '../api';

import AddInteractionForm from '../components/AddInteractionForm';
import InteractionTable from '../components/InteractionTable';
import SentimentChart from '../components/SentimentChart';
import ChannelChart from '../components/ChannelChart';
import SearchCustomer from '../components/SearchCustomer';

const Dashboard = () => {
    const [interactions, setInteractions] = useState([]);
    const [analytics, setAnalytics] = useState({ total_interactions: 0, positive: 0, negative: 0, neutral: 0 });
    const [channelAnalytics, setChannelAnalytics] = useState({ chat: 0, email: 0, social: 0 });
    const [sentimentFilter, setSentimentFilter] = useState('ALL');

    const loadAnalytics = async () => {
        try {
            const [analyticsRes, channelRes] = await Promise.all([
                api.get('/analytics'),
                api.get('/channel-analytics')
            ]);
            setAnalytics(analyticsRes.data);
            setChannelAnalytics(channelRes.data);
        } catch (error) {
            console.error('Failed to load analytics', error);
        }
    };

    const loadInteractions = useCallback(async () => {
        try {
            let res;
            if (sentimentFilter === 'ALL') {
                res = await api.get('/interactions');
            } else {
                res = await api.get(`/interactions/sentiment/${sentimentFilter}`);
            }
            setInteractions(res.data.interactions || []);
        } catch (error) {
            console.error('Failed to load interactions', error);
        }
    }, [sentimentFilter]);

    useEffect(() => {
        loadAnalytics();
    }, []);

    useEffect(() => {
        loadInteractions();
    }, [loadInteractions]);

    const handleInteractionAddedOrDeleted = () => {
        loadAnalytics();
        loadInteractions();
    };

    const handleSearchCustomer = async (customerId) => {
        if (!customerId) {
            // Revert to current filter if search is cleared
            loadInteractions();
            return;
        }
        try {
            const res = await api.get(`/customer-interactions/${customerId}`);
            setInteractions(res.data.interactions || []);
        } catch (error) {
            if (error.response?.status === 404) {
                setInteractions([]); // Clear on not found
            } else {
                console.error('Failed to search customer', error);
                alert('Customer not found or error occurred.');
            }
        }
        // Set filter to 'ALL' visually since we are filtering by customer now
        setSentimentFilter('ALL');
    };

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            <header className="dashboard-header">
                <div>
                    <h1 className="dashboard-title" style={{ display: 'flex', alignItems: 'center' }}>
                        <img src="/logo.png" alt="Logo" style={{ height: '60px', marginRight: '0.75rem' }} />
                        CX Customer Analytics
                    </h1>
                    <p className="dashboard-subtitle" style={{ marginTop: '0.5rem' }}>Monitor sentiment, track channels, and manage customer interactions intelligently.</p>
                </div>
            </header>

            {/* Analytics Top Row */}
            <div className="dashboard-grid">
                <div className="col-span-4 card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: '344px' }}>
                    <Users size={48} color="var(--primary-color)" style={{ marginBottom: '1.25rem', opacity: 0.9 }} />
                    <h3 style={{ fontSize: '1.125rem', color: 'var(--text-muted)', fontWeight: 500 }}>Total Interactions</h3>
                    <p style={{ fontSize: '3.5rem', fontWeight: 700, color: 'var(--text-main)', margin: '0.5rem 0', lineHeight: 1 }}>
                        {analytics.total_interactions}
                    </p>
                </div>
                <div className="col-span-4" style={{ minHeight: '344px' }}>
                    <SentimentChart data={analytics} />
                </div>
                <div className="col-span-4" style={{ minHeight: '344px' }}>
                    <ChannelChart data={channelAnalytics} />
                </div>
            </div>

            {/* Main Content Area */}
            <div className="dashboard-grid">
                <div className="col-span-4">
                    <AddInteractionForm onInteractionAdded={handleInteractionAddedOrDeleted} />
                </div>
                <div className="col-span-8">
                    <SearchCustomer onSearch={handleSearchCustomer} />
                    <InteractionTable
                        interactions={interactions}
                        onInteractionDeleted={handleInteractionAddedOrDeleted}
                        currentSentimentFilter={sentimentFilter}
                        setSentimentFilter={setSentimentFilter}
                    />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
