import React from 'react';
import { Helmet } from 'react-helmet';
import DashboardLayout from '@/components/DashboardLayout';
import ListeningSession from '@/components/listening/ListeningSession';

const Listening = () => {
  return (
    <DashboardLayout>
      <Helmet>
        <title>Listening Practice - 2MasterEnglish Academy</title>
        <meta name="description" content="Improve your listening skills with interactive sessions" />
      </Helmet>
      <ListeningSession />
    </DashboardLayout>
  );
};

export default Listening;