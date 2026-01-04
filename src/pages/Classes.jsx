import React from 'react';
import { Helmet } from 'react-helmet';
import DashboardLayout from '@/components/DashboardLayout';
import ClassManagement from '@/components/classes/ClassManagement';

const Classes = () => {
  return (
    <DashboardLayout>
      <Helmet>
        <title>Classes - 2MasterEnglish Academy</title>
        <meta name="description" content="Manage your classes and students" />
      </Helmet>
      <ClassManagement />
    </DashboardLayout>
  );
};

export default Classes;