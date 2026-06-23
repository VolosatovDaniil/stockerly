import React, { useState } from 'react';
import {
  Search, BookOpen, Ruler, Weight, Thermometer,
  Barcode, Grid3X3, Download
} from 'lucide-react';
import { skuCatalog } from '../data';

const SKUCatalog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = skuCatalog.filter((item) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.internalSku.toLowerCase().includes(q) ||
      item.upc.includes(q) ||
      item.productName.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-primary/10 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-amber-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text-primary">SKU Master Catalog</h2>
            <p className="text-xs text-text-muted">{skuCatalog.length} registered products</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-carbon border border-border-subtle rounded-lg text-sm text-text-secondary hover:text-text-primary hover:border-border-focus transition-colors cursor-pointer">
          <Download className="w-4 h-4" />
          Export Catalog
        </button>
      </div>

      {/* Search */}
      <div className="bg-slate-card rounded-xl border border-border-subtle p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by SKU, UPC, product name, or category..."
            className="w-full pl-10 pr-4 py-2 bg-carbon border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-border-focus transition-colors"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-card rounded-xl border border-border-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border-subtle">
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                  <span className="flex items-center gap-1.5"><Grid3X3 className="w-3 h-3" /> Internal SKU</span>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                  <span className="flex items-center gap-1.5"><Barcode className="w-3 h-3" /> UPC-A Code</span>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Product Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Category</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                  <span className="flex items-center gap-1.5"><Ruler className="w-3 h-3" /> Dimensions</span>
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-text-muted uppercase tracking-wider">
                  <span className="flex items-center gap-1.5 justify-end"><Weight className="w-3 h-3" /> Weight</span>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                  <span className="flex items-center gap-1.5"><Thermometer className="w-3 h-3" /> Temp Req.</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => (
                <tr key={item.id} className="border-b border-border-subtle hover:bg-carbon/30 transition-colors">
                  <td className="px-4 py-3">
                    <span className="font-mono text-amber-primary font-medium text-xs">{item.internalSku}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-text-secondary text-xs">{item.upc}</span>
                  </td>
                  <td className="px-4 py-3 text-text-primary text-xs font-medium">{item.productName}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/5 border border-border-subtle text-text-secondary">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-text-secondary text-xs">{item.dimensionsInches}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="font-mono text-text-primary text-xs">{item.weightLbs} lbs</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      item.tempRequirement.includes('Frozen') || item.tempRequirement.includes('Ultra-Cold') || item.tempRequirement.includes('Cryo')
                        ? 'text-cyan-400'
                        : item.tempRequirement.includes('Cold')
                        ? 'text-steel-blue'
                        : 'text-amber-primary'
                    }`}>
                      <Thermometer className="w-3 h-3" />
                      {item.tempRequirement}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-border-subtle flex items-center justify-between">
          <span className="text-xs text-text-muted">Showing {filteredItems.length} of {skuCatalog.length} products</span>
        </div>
      </div>
    </div>
  );
};

export default SKUCatalog;
