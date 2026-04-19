import { createBrowserRouter } from 'react-router-dom';

import {
  adminPages,
  buyerPages,
  publicPlaceholderPages,
  sellerPages
} from '../app/pageManifest';
import { AuthLayout } from '../layouts/AuthLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { SiteLayout } from '../layouts/SiteLayout';
import { GuestOnlyRoute, ProtectedRoute } from '../features/auth/RouteAccess';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { PagePlaceholder } from '../pages/shared/PagePlaceholder';
import { EmailVerificationPage } from '../pages/auth/EmailVerificationPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { ResetPasswordPage } from '../pages/auth/ResetPasswordPage';
import { SocialCallbackPage } from '../pages/auth/SocialCallbackPage';
import { TwoFactorPage } from '../pages/auth/TwoFactorPage';
import { ComparePage } from '../pages/public/ComparePage';
import { CarDetailsPage } from '../pages/public/CarDetailsPage';
import { ExplorePage } from '../pages/public/ExplorePage';
import { HomePage } from '../pages/public/HomePage';
import { SellerDirectoryPage } from '../pages/public/SellerDirectoryPage';
import { BuyerDashboardPage } from '../pages/buyer/BuyerDashboardPage';
import { SellerDashboardPage } from '../pages/seller/SellerDashboardPage';

const createPublicPlaceholderRoute = ([path, title, description]) => ({
  path,
  element: (
    <SiteLayout>
      <PagePlaceholder eyebrow="Public Page" title={title} description={description} />
    </SiteLayout>
  )
});

const createDashboardRoute = (prefix, section, [path, title], allowedRoles) => ({
  path: `${prefix}/${path}`,
  element: (
    <ProtectedRoute allowedRoles={allowedRoles}>
      <DashboardLayout
        section={section}
        items={(section === 'Buyer' ? buyerPages : section === 'Seller' ? sellerPages : adminPages).map(
          ([itemPath, itemTitle]) => [`/${prefix}/${itemPath}`, itemTitle]
        )}
      >
        {path === 'dashboard' && section === 'Buyer' ? (
          <BuyerDashboardPage />
        ) : path === 'dashboard' && section === 'Seller' ? (
          <SellerDashboardPage />
        ) : path === 'dashboard' && section === 'Admin' ? (
          <AdminDashboardPage />
        ) : (
          <PagePlaceholder
            dark
            eyebrow={`${section} Dashboard`}
            title={title}
            description={`${title} is scaffolded and ready for live data, charts, moderation workflows, or user settings.`}
          />
        )}
      </DashboardLayout>
    </ProtectedRoute>
  )
});

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <SiteLayout>
        <HomePage />
      </SiteLayout>
    )
  },
  {
    path: '/explore',
    element: (
      <SiteLayout>
        <ExplorePage />
      </SiteLayout>
    )
  },
  {
    path: '/cars/:slug',
    element: (
      <SiteLayout>
        <CarDetailsPage />
      </SiteLayout>
    )
  },
  {
    path: '/compare',
    element: (
      <SiteLayout>
        <ComparePage />
      </SiteLayout>
    )
  },
  {
    path: '/sellers',
    element: (
      <SiteLayout>
        <SellerDirectoryPage />
      </SiteLayout>
    )
  },
  {
    path: '/sellers/:sellerId',
    element: (
      <SiteLayout>
        <PagePlaceholder
          eyebrow="Seller Profile"
          title="Seller Profile Public Page"
          description="This route is reserved for public dealer profiles with reviews, response rate, verification history, and live inventory."
        />
      </SiteLayout>
    )
  },
  ...publicPlaceholderPages.map(createPublicPlaceholderRoute),
  {
    path: '/login',
    element: (
      <GuestOnlyRoute>
        <AuthLayout>
          <LoginPage />
        </AuthLayout>
      </GuestOnlyRoute>
    )
  },
  {
    path: '/register',
    element: (
      <GuestOnlyRoute>
        <AuthLayout>
          <RegisterPage />
        </AuthLayout>
      </GuestOnlyRoute>
    )
  },
  {
    path: '/forgot-password',
    element: (
      <GuestOnlyRoute>
        <AuthLayout>
          <ForgotPasswordPage />
        </AuthLayout>
      </GuestOnlyRoute>
    )
  },
  {
    path: '/reset-password',
    element: (
      <GuestOnlyRoute>
        <AuthLayout>
          <ResetPasswordPage />
        </AuthLayout>
      </GuestOnlyRoute>
    )
  },
  {
    path: '/email-verification',
    element: (
      <GuestOnlyRoute>
        <AuthLayout>
          <EmailVerificationPage />
        </AuthLayout>
      </GuestOnlyRoute>
    )
  },
  {
    path: '/two-factor-auth',
    element: (
      <GuestOnlyRoute>
        <AuthLayout>
          <TwoFactorPage />
        </AuthLayout>
      </GuestOnlyRoute>
    )
  },
  {
    path: '/social-login-callback',
    element: (
      <GuestOnlyRoute>
        <AuthLayout>
          <SocialCallbackPage />
        </AuthLayout>
      </GuestOnlyRoute>
    )
  },
  ...buyerPages.map((page) => createDashboardRoute('buyer', 'Buyer', page, ['buyer', 'seller', 'admin'])),
  ...sellerPages.map((page) => createDashboardRoute('seller', 'Seller', page, ['seller', 'admin'])),
  ...adminPages.map((page) => createDashboardRoute('admin', 'Admin', page, ['admin'])),
  {
    path: '*',
    element: (
      <SiteLayout>
        <PagePlaceholder
          eyebrow="404"
          title="Page not found"
          description="The route exists in the error shell and can be upgraded with search recovery, breadcrumbs, and personalized recommendations."
        />
      </SiteLayout>
    )
  }
]);
