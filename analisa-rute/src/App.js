import React, { useState } from 'react';
import { ArrowDown, CheckCircle, XCircle, AlertCircle, Download, Plane, Calendar, Users, DollarSign } from 'lucide-react';

export default function FlightAnalysisPDF() {
  const [showPrintButton, setShowPrintButton] = useState(true);

  const handlePrint = () => {
    window.print();
  };

  const flowSteps = [
    { id: 1, title: "Mulai Pencarian", desc: "Pencarian tiket pulang-pergi untuk 2 orang kolega (harus penerbangan yang sama)", type: "start" },
    { id: 2, title: "Filter Penerbangan Valid", desc: "Periksa ketersediaan penerbangan pada tanggal 1 Juli 2025 (pergi) dan 14 Juli 2025 (pulang)", type: "normal" },
    { id: 3, title: "Identifikasi Rute Pergi", desc: "Cari penerbangan dari Jakarta (CGK/GVA) menuju Swiss (QR/AF/SQ) pada 1 Juli 2025", type: "normal" },
    { id: 4, title: "Identifikasi Rute Pulang", desc: "Cari penerbangan dari Swiss (QR/AF/SQ) menuju Jakarta (CGK/GVA) pada 14 Juli 2025", type: "normal" },
    { id: 5, title: "Evaluasi Kombinasi Maskapai", desc: "Apakah menggunakan maskapai yang sama atau berbeda?", type: "decision" },
    { id: 6, title: "Pilihan A: Maskapai Sama | Pilihan B: Maskapai Berbeda", desc: "Gunakan Harga Combo × 2 orang | Gunakan Harga Satuan masing-masing × 2 orang", type: "decision" },
    { id: 7, title: "Bandingkan Semua Opsi", desc: "Urutkan berdasarkan: (1) Total harga terendah, (2) Waktu keberangkatan, (3) Durasi penerbangan", type: "normal" },
    { id: 8, title: "Verifikasi Kursi Tersedia", desc: "Pastikan kursi tersedia ≥ 2 untuk kedua penerbangan (kolom Kursi Tersedia)", type: "normal" },
    { id: 9, title: "Rekomendasi Final", desc: "Pilih kombinasi penerbangan dengan harga terbaik dan kursi mencukupi", type: "success" },
    { id: 10, title: "Selesai", desc: "Output: Maskapai pergi, maskapai pulang, total biaya untuk 2 orang", type: "success" }
  ];

  const flightOptions = [
    { opsi: "QR Combo", pergi: "QR (ID 5)", pulang: "QR (ID 6)", tipe: "Combo", total: "338,11", kursi: "1 + 2", status: "invalid", statusText: "❌ TIDAK LAYAK" },
    { opsi: "KL Combo", pergi: "KL (ID 1)", pulang: "KL (ID 2)", tipe: "Combo", total: "526,05", kursi: "6 + 6", status: "best", statusText: "✅ TERBAIK" },
    { opsi: "SQ Combo", pergi: "SQ (ID 3)", pulang: "SQ (ID 4)", tipe: "Combo", total: "586,26", kursi: "8 + 8", status: "valid", statusText: "✅ Layak" },
    { opsi: "KL + QR", pergi: "KL (ID 1)", pulang: "QR (ID 6)", tipe: "Satuan", total: "1.001,08", kursi: "6 + 2", status: "valid", statusText: "✅ Layak" },
    { opsi: "KL + SQ", pergi: "KL (ID 1)", pulang: "SQ (ID 4)", tipe: "Satuan", total: "1.183,07", kursi: "6 + 8", status: "valid", statusText: "✅ Layak" },
    { opsi: "SQ + KL", pergi: "SQ (ID 3)", pulang: "KL (ID 2)", tipe: "Satuan", total: "1.218,28", kursi: "8 + 6", status: "valid", statusText: "✅ Layak" }
  ];

  const comparisonData = [
    { kriteria: "Total Biaya (2 org)", kl: "526,05 ✅", sq: "586,26", berbeda: "1.001,08 - 1.218,28", best: "kl" },
    { kriteria: "Kursi Tersedia", kl: "6 + 6 ✅", sq: "8 + 8", berbeda: "Bervariasi", best: "kl" },
    { kriteria: "Konsistensi", kl: "Tinggi ✅", sq: "Tinggi", berbeda: "Rendah", best: "kl" },
    { kriteria: "Efisiensi Biaya", kl: "Terbaik ✅", sq: "Baik", berbeda: "Kurang Efisien", best: "kl" },
    { kriteria: "Rekomendasi", kl: "⭐ PILIHAN TERBAIK", sq: "Alternatif Baik", berbeda: "Tidak Direkomendasikan", best: "kl" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4 md:p-8">
      <style>{`
        @media print {
          body { background: white !important; }
          .no-print { display: none !important; }
          .page-break { page-break-before: always; }
          @page { size: A4; margin: 15mm; }
        }
      `}</style>

      {/* Print Button */}
      <div className="no-print max-w-6xl mx-auto mb-6">
        <button
          onClick={handlePrint}
          className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all transform hover:scale-105"
        >
          <Download size={20} />
          Download / Print PDF
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 md:p-12">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Plane size={48} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">ANALISIS PENERBANGAN</h1>
            <h2 className="text-xl md:text-2xl font-semibold mb-6">Jakarta ⇄ Swiss (Pulang-Pergi)</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <Calendar className="mx-auto mb-2" size={24} />
                <div className="text-sm opacity-90">Pencarian: 1 Mei 2025, 17:34:00</div>
                <div className="font-semibold">Pergi: 1 Juli 2025</div>
                <div className="font-semibold">Pulang: 14 Juli 2025</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <Users className="mx-auto mb-2" size={24} />
                <div className="text-sm opacity-90">Jumlah Penumpang</div>
                <div className="font-semibold text-xl">2 Orang</div>
                <div className="text-sm opacity-90">(Kolega - penerbangan sama)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="p-6 md:p-10">
          
          {/* PERSOALAN 1: Flowchart */}
          <section className="mb-12">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-lg mb-6">
              <h2 className="text-2xl font-bold">PERSOALAN 1: FLOWCHART PROSES PENCARIAN</h2>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 md:p-8">
              {flowSteps.map((step, index) => (
                <div key={step.id}>
                  <div className={`
                    rounded-xl p-5 shadow-md transition-all hover:shadow-lg
                    ${step.type === 'start' ? 'bg-blue-500 text-white' : ''}
                    ${step.type === 'normal' ? 'bg-white border-2 border-gray-200' : ''}
                    ${step.type === 'decision' ? 'bg-yellow-50 border-2 border-yellow-400' : ''}
                    ${step.type === 'success' ? 'bg-green-50 border-2 border-green-500' : ''}
                  `}>
                    <div className="flex items-start gap-4">
                      <div className={`
                        flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg
                        ${step.type === 'start' ? 'bg-white/30' : ''}
                        ${step.type === 'normal' ? 'bg-blue-600 text-white' : ''}
                        ${step.type === 'decision' ? 'bg-yellow-500 text-white' : ''}
                        ${step.type === 'success' ? 'bg-green-600 text-white' : ''}
                      `}>
                        {step.id}
                      </div>
                      <div className="flex-1">
                        <h4 className={`text-lg font-bold mb-2 ${step.type === 'start' ? 'text-white' : 'text-gray-800'}`}>
                          {step.title}
                        </h4>
                        <p className={`text-sm ${step.type === 'start' ? 'text-white/90' : 'text-gray-600'}`}>
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {index < flowSteps.length - 1 && (
                    <div className="flex justify-center py-3">
                      <ArrowDown className="text-gray-400" size={32} strokeWidth={3} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
              <div className="flex items-start gap-3 mb-4">
                <AlertCircle className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                <h3 className="text-lg font-bold text-gray-800">📋 Kriteria Penting</h3>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={18} />
                  <span className="text-gray-700">Kedua penumpang harus dalam penerbangan yang sama (pergi & pulang)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={18} />
                  <span className="text-gray-700">Kursi tersedia minimal 2 untuk setiap penerbangan</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={18} />
                  <span className="text-gray-700">Prioritas: Harga terendah, kemudian waktu yang sesuai</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={18} />
                  <span className="text-gray-700">Harga Combo (maskapai sama) vs Harga Satuan (maskapai berbeda)</span>
                </li>
              </ul>
            </div>
          </section>

          {/* PERSOALAN 2: Analisis */}
          <section className="page-break">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-lg mb-6">
              <h2 className="text-2xl font-bold">PERSOALAN 2: ANALISIS & REKOMENDASI</h2>
            </div>

            {/* Data Penerbangan */}
            <div className="mb-8 bg-blue-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Data Penerbangan yang Tersedia</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-blue-700 mb-2">Penerbangan Pergi (1 Juli 2025):</h4>
                  <ul className="space-y-1 text-gray-700">
                    <li><strong>ID 1:</strong> KL - Jakarta (CGK) → Swiss (GVA)</li>
                    <li><strong>ID 3:</strong> SQ - Jakarta (CGK) → Swiss (GVA)</li>
                    <li><strong>ID 5:</strong> QR - Jakarta (CGK) → Swiss (GVA)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-700 mb-2">Penerbangan Pulang (14 Juli 2025):</h4>
                  <ul className="space-y-1 text-gray-700">
                    <li><strong>ID 2:</strong> KL - Swiss (GVA) → Jakarta (CGK)</li>
                    <li><strong>ID 4:</strong> SQ - Swiss (GVA) → Jakarta (CGK)</li>
                    <li><strong>ID 6:</strong> QR - Swiss (GVA) → Jakarta (CGK)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tabel Perhitungan */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Perhitungan Biaya Semua Opsi</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse shadow-lg rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                      <th className="p-3 text-left">Opsi</th>
                      <th className="p-3 text-left">Maskapai Pergi</th>
                      <th className="p-3 text-left">Maskapai Pulang</th>
                      <th className="p-3 text-left">Tipe Harga</th>
                      <th className="p-3 text-left">Total (2 Orang)</th>
                      <th className="p-3 text-left">Kursi</th>
                      <th className="p-3 text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {flightOptions.map((option, idx) => (
                      <tr key={idx} className={`
                        ${option.status === 'best' ? 'bg-green-100 font-bold' : ''}
                        ${option.status === 'invalid' ? 'bg-red-100 line-through opacity-60' : ''}
                        ${option.status === 'valid' ? 'bg-white hover:bg-gray-50' : ''}
                        border-b border-gray-200
                      `}>
                        <td className="p-3">{option.opsi}</td>
                        <td className="p-3">{option.pergi}</td>
                        <td className="p-3">{option.pulang}</td>
                        <td className="p-3">{option.tipe}</td>
                        <td className="p-3 font-semibold">{option.total}</td>
                        <td className="p-3">{option.kursi}</td>
                        <td className="p-3">{option.statusText}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-lg p-6 mb-8">
              <div className="flex items-start gap-3">
                <AlertCircle className="text-yellow-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">⚠️ Catatan Penting:</h4>
                  <p className="text-gray-700">
                    Meskipun QR Combo memiliki harga termurah (338,11), opsi ini <strong>TIDAK LAYAK</strong> karena 
                    penerbangan pergi (ID 5) hanya memiliki 1 kursi tersedia, sedangkan dibutuhkan 2 kursi untuk kolega 
                    yang harus berangkat bersama.
                  </p>
                </div>
              </div>
            </div>

            {/* Rekomendasi */}
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-xl p-8 shadow-2xl mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">🎯 REKOMENDASI FINAL</h3>
              
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 mb-6">
                <h4 className="text-xl font-bold mb-4 text-center">✈️ Pilihan Terbaik: KL AIRLINES (Pulang-Pergi)</h4>
                <div className="space-y-2 text-center">
                  <p><strong>Penerbangan Pergi:</strong> KL - ID 1 (Jakarta → Swiss, 1 Juli 2025)</p>
                  <p><strong>Penerbangan Pulang:</strong> KL - ID 2 (Swiss → Jakarta, 14 Juli 2025)</p>
                </div>
              </div>

              <div className="text-center mb-4">
                <div className="inline-flex items-center gap-2 bg-white/30 backdrop-blur-sm rounded-full px-8 py-4">
                  <DollarSign size={32} />
                  <div>
                    <div className="text-5xl font-bold">526,05</div>
                    <div className="text-sm opacity-90">Untuk 2 Orang | Per orang: 263,02</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Justifikasi */}
            <div className="space-y-6 mb-8">
              <h3 className="text-xl font-bold text-gray-800">Justifikasi & Alasan Logis</h3>
              
              {[
                {
                  title: "HARGA PALING EKONOMIS (yang Layak)",
                  points: [
                    "Meskipun QR Combo lebih murah (338,11), penerbangan pergi QR hanya memiliki 1 kursi tersedia sehingga TIDAK MEMENUHI syarat untuk 2 orang",
                    "KL Combo adalah opsi termurah yang memiliki kursi mencukupi dengan 6 kursi tersedia pada kedua penerbangan",
                    "Penghematan: ~47% dibanding opsi maskapai berbeda termurah (KL + QR: 1.001,08)"
                  ]
                },
                {
                  title: "KETERSEDIAAN KURSI TERJAMIN",
                  points: [
                    "ID 1 (KL pergi): 6 kursi tersedia ✓",
                    "ID 2 (KL pulang): 6 kursi tersedia ✓",
                    "Lebih dari cukup untuk 2 penumpang kolega"
                  ]
                },
                {
                  title: "EFISIENSI HARGA COMBO",
                  points: [
                    "Menggunakan maskapai yang sama memberikan diskon signifikan melalui Harga Combo",
                    "KL Combo (526,05) jauh lebih murah dibanding kombinasi maskapai berbeda (minimal 1.001,08)",
                    "Efisiensi biaya sangat penting untuk perjalanan bisnis/kolega"
                  ]
                },
                {
                  title: "KONSISTENSI PELAYANAN",
                  points: [
                    "Satu maskapai untuk pulang-pergi memudahkan koordinasi bagasi",
                    "Akumulasi frequent flyer miles/loyalty points lebih optimal",
                    "Konsistensi pelayanan dan standar kenyamanan terjaga"
                  ]
                },
                {
                  title: "JADWAL SESUAI KEBUTUHAN",
                  points: [
                    "Tanggal penerbangan sesuai: 1 Juli 2025 (pergi) dan 14 Juli 2025 (pulang)",
                    "Pemesanan dilakukan pada 1 Mei 2025 (2 bulan sebelum keberangkatan)",
                    "Waktu persiapan yang cukup untuk kedua kolega"
                  ]
                }
              ].map((section, idx) => (
                <div key={idx} className="bg-green-50 border-l-4 border-green-500 rounded-lg p-6">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={20} />
                    {idx + 1}. {section.title}
                  </h4>
                  <ul className="space-y-2">
                    {section.points.map((point, pidx) => (
                      <li key={pidx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Tabel Perbandingan */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Ringkasan Perbandingan</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse shadow-lg rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                      <th className="p-3 text-left">Kriteria</th>
                      <th className="p-3 text-left">KL Combo</th>
                      <th className="p-3 text-left">SQ Combo</th>
                      <th className="p-3 text-left">Maskapai Berbeda</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((row, idx) => (
                      <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="p-3 font-semibold text-gray-800">{row.kriteria}</td>
                        <td className={`p-3 ${row.best === 'kl' ? 'bg-green-100 font-bold' : ''}`}>{row.kl}</td>
                        <td className="p-3">{row.sq}</td>
                        <td className="p-3">{row.berbeda}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Kesimpulan */}
            <div className="bg-gradient-to-r from-blue-100 to-indigo-100 border-l-4 border-blue-600 rounded-lg p-6">
              <h3 className="text-xl font-bold text-blue-800 mb-3">💡 Kesimpulan</h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Berdasarkan analisis komprehensif terhadap semua opsi penerbangan yang tersedia, 
                <strong> KL Airlines pulang-pergi</strong> merupakan pilihan optimal untuk perjalanan Jakarta-Swiss 
                bagi 2 orang kolega. Dengan total biaya <strong>526,05</strong>, opsi ini menawarkan kombinasi 
                terbaik antara <strong>harga ekonomis, ketersediaan kursi terjamin, dan konsistensi pelayanan</strong>.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Penghematan hampir <strong>50%</strong> dibanding opsi maskapai berbeda menjadikan pilihan ini 
                sangat <strong>cost-effective</strong> untuk perjalanan bisnis atau keperluan profesional.
              </p>
            </div>
          </section>

          {/* Footer */}
          <div className="mt-12 pt-6 border-t-2 border-gray-200 text-center text-gray-600 text-sm">
            <p className="font-bold mb-1">Laporan Analisis Penerbangan Jakarta - Swiss</p>
            <p className="mb-1">Disusun berdasarkan data penerbangan per 1 Mei 2025, 17:34:00</p>
          </div>
        </div>
      </div>
    </div>
  );
}