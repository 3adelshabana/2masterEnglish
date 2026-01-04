import React from 'react';
import { Helmet } from 'react-helmet';
import DashboardLayout from '@/components/DashboardLayout';
import ProfileSettings from '@/components/profile/ProfileSettings';

const Profile = () => {
  return (
    <DashboardLayout>
      <Helmet>
        <title>Profile Settings - 2MasterEnglish Academy</title>
        <meta name="description" content="Manage your account settings and preferences" />
      </Helmet>
      <ProfileSettings />
    </DashboardLayout>
  );
};

export default Profile;