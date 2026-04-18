import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  ChevronDown, 
  ChevronUp, 
  Printer, 
  RotateCcw, 
  PlaneTakeoff,
  Info
} from 'lucide-react';
import { visaRequirements } from './data/visaRequirements';

export default function App() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('belgiumVisaChecklist');
    if (saved) {
      try {
        setCheckedItems(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved checklist');
      }
    }
    
    // Expand first category by default
    const initialExpanded: Record<string, boolean> = {};
    visaRequirements.forEach((cat, index) => {
      initialExpanded[cat.id] = index === 0;
    });
    setExpandedCategories(initialExpanded);
  }, []);

  // Save to local storage when state changes
  useEffect(() => {
    localStorage.setItem('belgiumVisaChecklist', JSON.stringify(checkedItems));
  }, [checkedItems]);

  const toggleItem = (id: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const toggleCategory = (id: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const resetChecklist = () => {
    if (window.confirm('Apakah Anda yakin ingin mengatur ulang semua progres?')) {
      setCheckedItems({});
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Calculate progress
  const requiredItems = visaRequirements.flatMap((cat) =>
    cat.items.filter((item) => !item.optional)
  );
  const totalRequiredItems = requiredItems.length;
  const completedRequiredItems = requiredItems.filter((item) => checkedItems[item.id]).length;
  const progressPercentage = totalRequiredItems > 0
    ? Math.round((completedRequiredItems / totalRequiredItems) * 100)
    : 100;

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#2D3436] font-sans">
      {/* Header */}
      <header className="px-6 md:px-12 pt-8 pb-6 md:py-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 print:hidden">
        <div>
          <h1 className="text-[28px] md:text-3xl font-bold tracking-tight text-[#2D3436] flex items-center gap-3">
            <PlaneTakeoff className="h-8 w-8 text-[#E1B12C]" />
            Persyaratan Visa Belgia
          </h1>
          <p className="mt-1 text-sm text-[#636E72]">
            Daftar dokumen pengajuan Visa Schengen (Short Stay)
          </p>
        </div>
        
        {/* Progress Widget (Right aligned in header) */}
        <div className="flex flex-col items-start md:items-end w-full md:w-60">
          <span className="text-[14px] font-bold text-[#2D3436] mb-2">{progressPercentage}% Siap</span>
          <div className="w-full h-[6px] bg-[#DFE6E9] rounded-[3px] overflow-hidden relative">
            <div 
              className="absolute left-0 top-0 h-full bg-[#00B894] rounded-[3px] transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </header>

      {/* Buttons Header (Top right layout, below header for mobile, flex in lg) */}
      <div className="px-6 md:px-12 pb-6 flex gap-3 print:hidden justify-end">
        <button 
          onClick={resetChecklist}
          className="flex items-center gap-2 px-6 py-3 bg-[#F1F2F6] text-[#636E72] hover:text-[#2D3436] hover:bg-[#E2E6EA] rounded-xl transition-colors text-sm font-semibold flex-1 md:flex-none justify-center"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-6 py-3 bg-[#2D3436] text-white hover:bg-slate-800 rounded-xl transition-colors text-sm font-semibold flex-1 md:flex-none justify-center"
        >
          <Printer className="h-4 w-4" />
          Cetak
        </button>
      </div>

      <main className="px-6 md:px-12 pb-12">
        {/* Print Header (Only visible when printing) */}
        <div className="hidden print:block mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Checklist Dokumen Visa Schengen (Belgia)</h1>
          <p className="text-gray-600">Terakhir diperbarui: {new Date().toLocaleDateString('id-ID')}</p>
        </div>

        {/* Checklist Categories - Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {visaRequirements.map((category) => {
            const isExpanded = expandedCategories[category.id];
            const requiredCategoryItems = category.items.filter((item) => !item.optional);
            const categoryCompleted = requiredCategoryItems.length === 0 || requiredCategoryItems.every((item) => checkedItems[item.id]);

            return (
              <div 
                key={category.id} 
                className="bg-white rounded-[20px] p-6 shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-[#DFE6E9] flex flex-col print:border-b print:shadow-none print:break-inside-avoid print:p-0"
              >
                {/* Category Header */}
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full flex items-center justify-between mb-5 focus:outline-none bg-transparent hover:bg-transparent"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#F1F2F6] rounded-xl flex items-center justify-center shrink-0 print:border print:border-black">
                      {categoryCompleted ? (
                        <CheckCircle2 className="h-5 w-5 text-[#00B894] print:text-black" />
                      ) : (
                        <Circle className="h-5 w-5 text-[#DFE6E9] print:text-black" />
                      )}
                    </div>
                    <h2 className="font-semibold text-[15px] uppercase tracking-wide text-[#2D3436] text-left">
                      {category.title}
                    </h2>
                  </div>
                  <div className="text-[#636E72] print:hidden">
                    {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </div>
                </button>

                {/* Category Items */}
                {(isExpanded || window.matchMedia('print').matches) && (
                  <div className="flex flex-col gap-4 print:block print:space-y-4">
                    {category.items.map((item) => {
                      const isChecked = checkedItems[item.id] || false;
                      const itemClass = `group flex items-start gap-4 cursor-pointer`;
                      const labelClass = `block text-[14px] font-medium mb-0.5 cursor-pointer ${isChecked ? 'text-[#636E72] line-through decoration-[#DFE6E9]' : 'text-[#2D3436]'}`;
                      const descClass = `text-[12px] leading-relaxed ${isChecked ? 'text-[#636E72]/70' : 'text-[#636E72]'}`;

                      return (
                        <div 
                          key={item.id} 
                          className={itemClass}
                          onClick={() => toggleItem(item.id)}
                        >
                          <button className="mt-0.5 shrink-0 focus:outline-none print:hidden">
                            <div className={`w-5 h-5 shrink-0 border-2 rounded-[6px] flex items-center justify-center transition-colors ${isChecked ? 'bg-[#00B894] border-[#00B894]' : 'border-[#DFE6E9]'}`}>
                              {isChecked && <span className="text-white text-[12px] font-bold leading-none">✓</span>}
                            </div>
                          </button>
                          
                          {/* Print Checkbox */}
                          <div className="hidden print:block mt-0.5 shrink-0">
                            {isChecked ? (
                              <span className="inline-block w-5 h-5 border-2 border-black bg-black text-white text-center leading-4 font-bold rounded-sm">✓</span>
                            ) : (
                              <span className="inline-block w-5 h-5 border-2 border-black rounded-sm"></span>
                            )}
                          </div>

                          <div className="flex-1">
                            <label className={labelClass}>
                              {item.label}
                              {item.optional && (
                                <span className="ml-2 text-[11px] font-semibold uppercase tracking-wide text-[#636E72] align-middle">
                                  Opsional
                                </span>
                              )}
                            </label>
                            {item.description && (
                              <p className={descClass}>
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-[#F1F2F6] border border-[#DFE6E9] rounded-[20px] p-6 flex items-start gap-4 print:hidden">
          <Info className="h-6 w-6 text-[#636E72] shrink-0 mt-0.5" />
          <div className="text-[13px] text-[#636E72]">
            <p className="font-semibold text-[#2D3436] mb-2">Catatan Penting:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Pastikan semua dokumen fotokopi jelas dan dapat dibaca.</li>
              <li>Sediakan dokumen asli saat wawancara/penyerahan berkas karena pihak kedutaan mungkin meminta untuk diperlihatkan.</li>
              <li>Persyaratan dapat berubah sewaktu-waktu; disarankan mengecek website VFS Global atau Kedutaan Besar Belgia untuk memastikan update terbaru.</li>
              <li>Aplikasi ini menyimpan progres Anda secara lokal di browser, jangan ragu untuk menutup dan membuka kembali.</li>
            </ul>
          </div>
        </div>

        {/* Footer info matching target style */}
        <div className="mt-12 flex gap-10 text-[#636E72] text-[12px] print:hidden">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#00B894]"></div>
            <span>Update Terakhir: {new Date().toLocaleDateString('id-ID', {day: 'numeric', month: 'long', year: 'numeric'})}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📍 Lokasi: VFS Global Jakarta/Surabaya</span>
          </div>
        </div>

      </main>
    </div>
  );
}

