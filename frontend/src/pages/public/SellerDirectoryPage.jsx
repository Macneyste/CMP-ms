import { Badge } from '../../components/ui/Badge';
import { mockSellers } from '../../data/mockCars';

export function SellerDirectoryPage() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Seller Directory</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-slate-900">Trusted dealers and verified sellers</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-500">
            Public seller pages can highlight reviews, response rate, inventory, and verification status.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {mockSellers.map((seller) => (
            <article key={seller.id} className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-slate-900 text-lg font-bold text-white">
                  {seller.name.charAt(0)}
                </div>
                <Badge tone="success">{seller.rating} rated</Badge>
              </div>
              <h2 className="mt-6 font-display text-2xl font-bold text-slate-900">{seller.name}</h2>
              <p className="mt-2 text-sm text-slate-500">
                {seller.city}, {seller.state}
              </p>
              <p className="mt-4 text-base text-slate-600">{seller.specialization}</p>
              <div className="mt-6 rounded-2xl bg-white p-4">
                <p className="text-sm text-slate-400">Live inventory</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">{seller.inventory} listings</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

