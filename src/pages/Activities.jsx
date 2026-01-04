import React from 'react';
import { Helmet } from 'react-helmet';
import DashboardLayout from '@/components/DashboardLayout';
import ActivitiesHub from '@/components/activities/ActivitiesHub';

const Activities = () => {
  return (
    <DashboardLayout>
      <Helmet>
        <title>Activities - 2MasterEnglish Academy</title>
        <meta name="description" content="Engage with interactive learning activities" />
      </Helmet>
      <ActivitiesHub />
    </DashboardLayout>
  );
};

export default Activities;