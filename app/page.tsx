'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [inputCode, setInputCode] = useState('');
  const [outputCode, setOutputCode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentLayer, setCurrentLayer] = useState(0);
  const [totalLayers, setTotalLayers] = useState(0);
  const [stats, setStats] = useState({ original: 0, obfuscated: 0, increase: 0 });

  const obfuscate = async () => {
    if (!inputCode.trim()) {
      alert('الرجاء إدخال كود بايثون');
      return;
    }

    setIsProcessing(true);
    setCurrentLayer(0);
    setOutputCode('');

    try {
      const response = await fetch('/api/obfuscate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: inputCode }),
      });

      if (!response.ok) throw new Error('فشل التشويش');

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let result = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6));

                if (data.layer !== undefined) {
                  setCurrentLayer(data.layer);
                  setTotalLayers(data.total);
                } else if (data.result) {
                  result = data.result;
                  setOutputCode(result);
                  setStats({
                    original: inputCode.length,
                    obfuscated: result.length,
                    increase: ((result.length / inputCode.length - 1) * 100)
                  });
                }
              } catch (e) {}
            }
          }
        }
      }
    } catch (error) {
      alert('حدث خطأ: ' + error);
    } finally {
      setIsProcessing(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outputCode);
    alert('تم النسخ!');
  };

  const downloadCode = () => {
    const blob = new Blob([outputCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'obfuscated.py';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  White Wolf Obfuscator
                </h1>
                <p className="text-sm text-gray-400">Military-Grade Python Protection 2026</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">حقوق الذئب الأبيض</p>
              <p className="text-xs text-cyan-500">@j49_c</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: '🛡️', text: '200+ طبقة حماية', color: 'from-cyan-500 to-blue-500' },
            { icon: '🔐', text: 'تشفير متعدد الطبقات', color: 'from-blue-500 to-purple-500' },
            { icon: '⚡', text: 'مضاد للتصحيح', color: 'from-purple-500 to-pink-500' },
            { icon: '🎯', text: 'حماية عسكرية', color: 'from-pink-500 to-red-500' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-gray-700 rounded-xl p-4 text-center"
            >
              <div className="text-3xl mb-2">{feature.icon}</div>
              <div className={`text-sm font-semibold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}>
                {feature.text}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Editor Section */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Input */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-cyan-400">📝 كود المصدر</h2>
              <span className="text-xs text-gray-500">{inputCode.length} حرف</span>
            </div>
            <textarea
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              placeholder="# ضع كود بايثون هنا...&#x0a;def hello():&#x0a;    print('Hello World')"
              className="w-full h-96 bg-black/50 border border-gray-700 rounded-xl p-4 font-mono text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
              dir="ltr"
            />
          </motion.div>

          {/* Output */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-green-400">🔒 كود مشوش</h2>
              <div className="flex gap-2">
                {outputCode && (
                  <>
                    <button onClick={copyToClipboard} className="text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-lg transition">
                      نسخ
                    </button>
                    <button onClick={downloadCode} className="text-xs bg-cyan-600 hover:bg-cyan-700 px-3 py-1 rounded-lg transition">
                      تحميل
                    </button>
                  </>
                )}
              </div>
            </div>
            <div className="relative">
              <textarea
                value={outputCode}
                readOnly
                placeholder="الكود المشوش سيظهر هنا..."
                className="w-full h-96 bg-black/50 border border-gray-700 rounded-xl p-4 font-mono text-xs text-green-300 focus:outline-none resize-none"
                dir="ltr"
              />
              {isProcessing && (
                <div className="absolute inset-0 bg-black/80 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-cyan-400 font-bold">جاري التشويش...</p>
                    <p className="text-sm text-gray-400 mt-2">طبقة {currentLayer} من {totalLayers}</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 text-center"
        >
          <button
            onClick={obfuscate}
            disabled={isProcessing || !inputCode.trim()}
            className="bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-4 px-12 rounded-2xl text-lg shadow-2xl shadow-cyan-500/50 transition-all transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
          >
            {isProcessing ? '⚡ جاري التشويش...' : '🚀 ابدأ التشويش العسكري'}
          </button>
        </motion.div>

        {/* Stats */}
        {stats.obfuscated > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 grid grid-cols-3 gap-4"
          >
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-4 text-center">
              <p className="text-gray-400 text-sm mb-1">الحجم الأصلي</p>
              <p className="text-2xl font-bold text-white">{stats.original.toLocaleString()}</p>
              <p className="text-xs text-gray-500">بايت</p>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-4 text-center">
              <p className="text-gray-400 text-sm mb-1">الحجم المشوش</p>
              <p className="text-2xl font-bold text-cyan-400">{stats.obfuscated.toLocaleString()}</p>
              <p className="text-xs text-gray-500">بايت</p>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-4 text-center">
              <p className="text-gray-400 text-sm mb-1">نسبة الزيادة</p>
              <p className="text-2xl font-bold text-green-400">{stats.increase.toFixed(1)}%</p>
              <p className="text-xs text-gray-500">أقوى حماية</p>
            </div>
          </motion.div>
        )}

        {/* Techniques */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-xl border border-gray-800 rounded-2xl p-8"
        >
          <h3 className="text-xl font-bold mb-6 text-center bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            ⚔️ تقنيات الحماية المتقدمة
          </h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            {[
              'AST Manipulation', 'Control Flow Flattening', 'Polymorphic Obfuscation',
              'Runtime Decryption', 'Custom VM Interpreter', 'String Encryption',
              'Anti-Debug Protection', 'Junk Code Insertion', 'Dead Code Injection',
              'Variable Renaming', 'Opaque Predicates', 'Code Splitting',
              'Loop Unrolling', 'Branch Inversion', 'Self-Modifying Code',
              'Lambda Obfuscation', 'Bytecode Patching', 'MBA Obfuscation',
              'Anti-Reversing', 'Anti-Tamper', 'Multiple Exec Layers',
              'Custom Encoding', 'Self-Generating Code', 'Anti-Decompiler',
            ].map((tech, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-300">
                <span className="text-green-500">✓</span>
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-800 bg-black/50 backdrop-blur-xl py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">حقوق الذئب الأبيض - @j49_c</p>
          <p className="text-sm text-gray-600 mt-2">أقوى تشويش بايثون 2026 | Military-Grade Protection</p>
        </div>
      </footer>
    </div>
  );
}
