import React from 'react';
import { Helmet } from 'react-helmet';
import DashboardLayout from '@/components/DashboardLayout';
import ReadingPractice from '@/components/reading/ReadingPractice';

const Reading = () => {
  return (
    <DashboardLayout>
      <Helmet>
        <title>Reading Practice - 2MasterEnglish Academy</title>
        <meta name="description" content="Enhance your reading comprehension skills" />
      </Helmet>
      <ReadingPractice />
    </DashboardLayout>
  );
};

export default Reading;