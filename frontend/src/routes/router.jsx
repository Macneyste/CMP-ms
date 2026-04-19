import { createBrowserRouter } from 'react-router-dom';

import {
  adminPages,
  authPages,
  buyerPages,
  publicPlaceholderPages,
  sellerPages
} from '../app/pageManifest';
import { AuthLayout } from '../layouts/AuthLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { SiteLayout } from '../layouts/SiteLayout';
import { PagePlaceholder } from '../pages/shared/PagePlaceholder';
import { ComparePage } from '../pages/public/ComparePage';
import { CarDetailsPage } from '../pages/public/CarDetailsPage';
import { ExplorePage } from '../pages/public/ExplorePage';
import { HomePage } from '../pages/public/HomePage';
import { SellerDirectoryPage } from '../pages/public/SellerDirectoryPage';

const createPublicPlaceholderRoute = ([path, title, description]) => ({
  path,
  element: (
    <SiteLayout>
      <PagePlaceholder eyebrow="Public Page" title={title} description={description} />
    </SiteLayout>
  )
});

const createAuthRoute = ([path, title]) => ({
  path,
  element: (
    <AuthLayout>
      <PagePlaceholder
        eyebrow="Authentication"
        title={title}
        description="This auth route is wired into the shell and ready for forms, social callbacks, MFA, and verification flows."
      />
    </AuthLayout>
  )
});

const createDashboardRoute = (prefix, section, [path, title]) => ({
  path: `${prefix}/${path}`,
  element: (
    <DashboardLayout
      section={section}
      items={(section === 'Buyer' ? buyerPages : section === 'Seller' ? sellerPages : adminPages).map(
        ([itemPath, itemTitle]) => [`/${prefix}/${itemPath}`, itemTitle]
      )}
    >
      <PagePlaceholder
        eyebrow={`${section} Dashboard`}
        title={title}
        description={`${title} is scaffolded and ready for live data, charts, moderation workflows, or user settings.`}
        dark
      />
    </DashboardLayout>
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
  ...authPages.map(createAuthRoute),
  ...buyerPages.map((page) => createDashboardRoute('buyer', 'Buyer', page)),
  ...sellerPages.map((page) => createDashboardRoute('seller', 'Seller', page)),
  ...adminPages.map((page) => createDashboardRoute('admin', 'Admin', page)),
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
