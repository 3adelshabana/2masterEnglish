import React from 'react';
import { Helmet } from 'react-helmet';
import DashboardLayout from '@/components/DashboardLayout';
import WritingPractice from '@/components/writing/WritingPractice';

const Writing = () => {
  return (
    <DashboardLayout>
      <Helmet>
        <title>Writing Practice - 2MasterEnglish Academy</title>
        <meta name="description" content="Improve your writing skills with guided prompts" />
      </Helmet>
      <WritingPractice />
    </DashboardLayout>
  );
};

export default Writing;