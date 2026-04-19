export const buyerDashboard = {
  stats: [
    { label: 'Saved cars', value: '18', change: '+3 this week' },
    { label: 'Active alerts', value: '6', change: '2 price drops today', tone: 'success' },
    { label: 'Open inquiries', value: '4', change: '1 seller replied in the last hour' },
    { label: 'Profile score', value: '80%', change: 'Complete ID check to boost trust', tone: 'warning' }
  ],
  alerts: [
    { title: '2024 Porsche Taycan 4S', meta: 'Price dropped by $2,500', status: 'New' },
    { title: 'BMW X5 xDrive50e', meta: 'Matching search in Austin, TX', status: 'Match' },
    { title: 'Mercedes-AMG G63', meta: 'Seller opened new Saturday test-drive slots', status: 'Action' }
  ],
  inquiries: [
    { seller: 'North Bay Performance', subject: 'Porsche 911 Carrera S', status: 'Awaiting reply' },
    { seller: 'Urban Ridge Autos', subject: 'BMW X5 xDrive50e', status: 'Quote received' },
    { seller: 'Velora Signature EV', subject: 'Porsche Taycan 4S', status: 'Test drive confirmed' }
  ]
};

export const sellerDashboard = {
  stats: [
    { label: 'Live listings', value: '24', change: '+2 approved today' },
    { label: 'Total views', value: '18.4k', change: '+12.8% week over week', tone: 'success' },
    { label: 'Fresh inquiries', value: '31', change: 'Average response 18 min', tone: 'success' },
    { label: 'Lead quality', value: '92%', change: '3 hot buyers waiting', tone: 'warning' }
  ],
  inbox: [
    { buyer: 'Jordan M.', subject: 'Financing options for Taycan 4S', priority: 'Hot' },
    { buyer: 'Layla H.', subject: 'Trade-in request for BMW X5', priority: 'Warm' },
    { buyer: 'Chris D.', subject: 'Shipping estimate to Seattle', priority: 'New' }
  ],
  listingHealth: [
    { title: '2024 Porsche Taycan 4S', detail: 'High saves, low photo completion', action: 'Add interior gallery' },
    { title: '2023 BMW X5 xDrive50e', detail: 'Strong CTR, pricing in top 15%', action: 'Keep featured' },
    { title: '2022 Mercedes-AMG G63', detail: 'Inquiry volume cooling off', action: 'Consider price review' }
  ]
};

export const adminDashboard = {
  stats: [
    { label: 'Active users', value: '3,482', change: '+184 in the last 24h', tone: 'success' },
    { label: 'Pending moderation', value: '16', change: '5 need image review', tone: 'warning' },
    { label: 'Today inquiries', value: '248', change: 'Conversion rate 4.8%', tone: 'success' },
    { label: 'Flagged events', value: '9', change: '2 urgent trust cases', tone: 'danger' }
  ],
  moderationQueue: [
    { item: 'Dealer watermark detected on 3 new uploads', owner: 'Urban Ridge Autos', status: 'Review now' },
    { item: 'Duplicate VIN submission blocked', owner: 'Private seller', status: 'Investigate' },
    { item: 'Potential spam inquiry cluster', owner: '3 accounts', status: 'Rate-limit applied' }
  ],
  auditHighlights: [
    { title: 'Average response time', value: '19 min' },
    { title: 'Listings approved today', value: '42' },
    { title: 'Reported content resolved', value: '11' }
  ]
};
