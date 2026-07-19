import { motion } from 'motion/react';
import { TOOL_REGISTRY } from '../tools/registry';
import { CATEGORIES } from '../tools/categories';
import { CATEGORY_ICONS } from '../tools/registry';
import { Link } from 'react-router-dom';

export default function AllToolsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black mb-12">All Tools</h1>
      {CATEGORIES.map((cat) => {
        const CatIcon = CATEGORY_ICONS[cat.id];
        const tools = TOOL_REGISTRY.filter((t) => t.category === cat.id);
        if (tools.length === 0) return null;

        return (
          <section key={cat.id} className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl text-blue-600 dark:text-blue-400">
                <CatIcon className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-black">{cat.name}</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {tools.map((tool) => (
                <Link
                  key={tool.id}
                  to={`/tools/${tool.slug}`}
                  className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl hover:border-blue-500 dark:hover:border-blue-500 transition-all group hover:shadow-lg"
                >
                  <tool.icon className="w-8 h-8 text-neutral-400 group-hover:text-blue-500 mb-4 transition-colors" />
                  <h3 className="font-bold mb-1">{tool.name}</h3>
                  <p className="text-sm text-neutral-500">{tool.description}</p>
                  {tool.comingSoon && (
                    <span className="inline-block mt-2 text-xs font-bold text-amber-600 bg-amber-50 dark:bg-amber-900/20 px-2 py-0.5 rounded-full">
                      Coming Soon
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
