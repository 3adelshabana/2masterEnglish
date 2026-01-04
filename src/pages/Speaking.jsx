import React from 'react';
import { Helmet } from 'react-helmet';
import DashboardLayout from '@/components/DashboardLayout';
import SpeakingPractice from '@/components/speaking/SpeakingPractice';

const Speaking = () => {
  return (
    <DashboardLayout>
      <Helmet>
        <title>Speaking Practice - 2MasterEnglish Academy</title>
        <meta name="description" content="Practice your speaking skills with AI-powered feedback" />
      </Helmet>
      <SpeakingPractice />
    </DashboardLayout>
  );
};

export default Speaking;