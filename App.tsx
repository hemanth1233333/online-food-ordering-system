
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { BasicFunctions } from './components/BasicFunctions';
import { AdvancedFunctions } from './components/AdvancedFunctions';
import { QueryVisualizer } from './components/QueryVisualizer';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'basic' && <BasicFunctions />}
      {activeTab === 'advanced' && <AdvancedFunctions />}
      {activeTab === 'queries' && <QueryVisualizer />}
    </Layout>
  );
}
