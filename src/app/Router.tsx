import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from './AppShell';
import { HomePage } from '../features/home/HomePage';
import { WelcomePage } from '../features/auth/WelcomePage';
import { LoginPage } from '../features/auth/LoginPage';
import { RegisterPage } from '../features/auth/RegisterPage';
import { RegisterSuccessPage } from '../features/auth/RegisterSuccessPage';
import { VolunteerDashboardPage } from '../features/dashboards/VolunteerDashboardPage';
import { ReportsPage } from '../features/reports/ReportsPage';
import { ProfilePage } from '../features/profile/ProfilePage';
import { LanguagePage } from '../features/language/LanguagePage';
import { DiscoverPage } from '../features/discover/DiscoverPage';
import { LearnHubPage } from '../features/learn/LearnHubPage';
import { TopicDetailPage } from '../features/learn/TopicDetailPage';
import { MythVsFactPage } from '../features/discover/MythVsFactPage';
import { LearningPathsPage } from '../features/discover/LearningPathsPage';
import { LocalVoicePage } from '../features/discover/LocalVoicePage';
import { SituationSimulatorPage } from '../features/discover/SituationSimulatorPage';
import { NaloxoneEducationPage } from '../features/discover/NaloxoneEducationPage';
import { WellbeingPage } from '../features/wellbeing/WellbeingPage';
import { CheckLauncherPage } from '../features/check/CheckLauncherPage';
import { AssistCheckPage } from '../features/check/AssistCheckPage';
import { AuditCheckPage } from '../features/check/AuditCheckPage';
import { CheckResultPage } from '../features/check/CheckResultPage';
import { CalmNowPage } from '../features/wellbeing/CalmNowPage';
import { JournalPage } from '../features/wellbeing/JournalPage';
import { TrackerPage } from '../features/tracker/TrackerPage';
import { NicotineTrackerPage } from '../features/wellbeing/NicotineTrackerPage';
import { MovementTrackerPage } from '../features/wellbeing/MovementTrackerPage';
import { PersonalSupportPlanPage } from '../features/wellbeing/PersonalSupportPlanPage';
import { StealthModePage } from '../features/wellbeing/StealthModePage';
import { GratitudeWallPage } from '../features/wellbeing/GratitudeWallPage';
import { NavChetnaPage } from '../features/navchetna/NavChetnaPage';
import { JeevanSetuPage } from '../features/jeevansetu/JeevanSetuPage';
import { CareCommunityPage } from '../features/care/CareCommunityPage';
import { HelpPage } from '../features/help/HelpPage';
import { FinderPage } from '../features/finder/FinderPage';
import { FacilityDetailPage } from '../features/finder/FacilityDetailPage';
import { CareCalendarPage } from '../features/care/CareCalendarPage';
import { FamilyPage } from '../features/family/FamilyPage';
import { DoctorCollaborationPage } from '../features/care/DoctorCollaborationPage';
import { PledgePage } from '../features/pledge/PledgePage';
import { CampaignsPage } from '../features/care/CampaignsPage';
import { OrganisationDashboardPage } from '../features/organisation/OrganisationDashboardPage';
import { UttarakhandConnectPage } from '../features/uttarakhand/UttarakhandConnectPage';
import { DistrictNavigatorPage } from '../features/uttarakhand/DistrictNavigatorPage';
import { DistrictPulsePage } from '../features/uttarakhand/DistrictPulsePage';
import { VolunteerHubPage } from '../features/uttarakhand/VolunteerHubPage';
import { ObservatoryPage } from '../features/uttarakhand/ObservatoryPage';
import { OfflineHelpPassportPage } from '../features/uttarakhand/OfflineHelpPassportPage';
import { GeofencingConceptPage } from '../features/uttarakhand/GeofencingConceptPage';
import { AiPrototypesPage } from '../features/ai-prototypes/AiPrototypesPage';
import { TrustPage } from '../features/trust/TrustPage';
import { RolesPage } from '../features/roles/RolesPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
};

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppShell>
        <Routes>
          {/* 0. Starter Welcome, Authentication & Role Onboarding */}
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/register/success" element={<RegisterSuccessPage />} />
          <Route path="/onboarding" element={<Navigate to="/welcome" replace />} />

          {/* 1. Role-Specific Dashboards, Personalised Reports & Profile */}
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard/individual" element={<HomePage />} />
          <Route path="/dashboard/volunteer" element={<VolunteerDashboardPage />} />
          <Route path="/dashboard/organisation" element={<OrganisationDashboardPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/language" element={<LanguagePage />} />

          {/* 2. Discover Hub & Module A */}
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/learn" element={<LearnHubPage />} />
          <Route path="/learn/:topic" element={<TopicDetailPage />} />
          <Route path="/myth-vs-fact" element={<MythVsFactPage />} />
          <Route path="/learning-paths" element={<LearningPathsPage />} />
          <Route path="/local-voice" element={<LocalVoicePage />} />
          <Route path="/simulator" element={<SituationSimulatorPage />} />
          <Route path="/naloxone" element={<NaloxoneEducationPage />} />

          {/* 3. My Wellbeing Hub & Module B */}
          <Route path="/wellbeing" element={<WellbeingPage />} />
          <Route path="/check" element={<CheckLauncherPage />} />
          <Route path="/check/assist" element={<AssistCheckPage />} />
          <Route path="/check/audit" element={<AuditCheckPage />} />
          <Route path="/check/result/:id" element={<CheckResultPage />} />
          <Route path="/calmnow" element={<CalmNowPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/tracker" element={<TrackerPage />} />
          <Route path="/nicotine" element={<NicotineTrackerPage />} />
          <Route path="/movement" element={<MovementTrackerPage />} />
          <Route path="/support-plan" element={<PersonalSupportPlanPage />} />
          <Route path="/stealth" element={<StealthModePage />} />
          <Route path="/gratitude" element={<GratitudeWallPage />} />
          <Route path="/navchetna" element={<NavChetnaPage />} />
          <Route path="/jeevansetu" element={<JeevanSetuPage />} />
          <Route path="/milestones" element={<Navigate to="/jeevansetu" replace />} />

          {/* 4. Care & Community Hub & Module C */}
          <Route path="/care" element={<CareCommunityPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/finder" element={<FinderPage />} />
          <Route path="/finder/:id" element={<FacilityDetailPage />} />
          <Route path="/calendar" element={<CareCalendarPage />} />
          <Route path="/family" element={<FamilyPage />} />
          <Route path="/collaboration" element={<DoctorCollaborationPage />} />
          <Route path="/pledge" element={<PledgePage />} />
          <Route path="/campaigns" element={<CampaignsPage />} />
          <Route path="/organisation" element={<OrganisationDashboardPage />} />

          {/* 5. Uttarakhand Connect Hub, Module D, AI Prototypes & Settings */}
          <Route path="/uttarakhand" element={<UttarakhandConnectPage />} />
          <Route path="/districts" element={<DistrictNavigatorPage />} />
          <Route path="/district-pulse" element={<DistrictPulsePage />} />
          <Route path="/volunteer" element={<VolunteerHubPage />} />
          <Route path="/observatory" element={<ObservatoryPage />} />
          <Route path="/passport" element={<OfflineHelpPassportPage />} />
          <Route path="/geofencing" element={<GeofencingConceptPage />} />
          <Route path="/ai-prototypes" element={<AiPrototypesPage />} />
          <Route path="/trust" element={<TrustPage />} />
          <Route path="/settings" element={<TrustPage />} />
          <Route path="/roles" element={<RolesPage />} />

          {/* Legacy route redirects (NO Admin role) */}
          <Route path="/admin" element={<Navigate to="/observatory" replace />} />
          <Route path="/counsellor" element={<Navigate to="/collaboration" replace />} />
          <Route path="/more" element={<Navigate to="/uttarakhand" replace />} />
          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
};
