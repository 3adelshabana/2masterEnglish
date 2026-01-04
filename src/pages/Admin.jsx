import React from 'react';
import { Helmet } from 'react-helmet';
import DashboardLayout from '@/components/DashboardLayout';
import AdminPanel from '@/components/admin/AdminPanel';

const Admin = () => {
  return (
    <DashboardLayout>
      <Helmet>
        <title>Admin Panel - 2MasterEnglish Academy</title>
        <meta name="description" content="System administration and management" />
      </Helmet>
      <AdminPanel />
    </DashboardLayout>
  );
};

export default Admin;