import {
  FileImage,
  FileText,
  FileType,
  FileSpreadsheet,
  Presentation,
  Combine,
  Scissors,
  Palette,
  Gauge,
  Image as ImageIcon,
  Type,
} from 'lucide-react';
import type { ToolDefinition } from './registry.types';

export const CATEGORY_ICONS: Record<string, typeof FileImage> = {
  image: FileImage,
  pdf: FileText,
  document: FileType,
  spreadsheet: FileSpreadsheet,
  presentation: Presentation,
};

const soon = (def: Omit<ToolDefinition, 'component' | 'comingSoon' | 'processingMode' | 'supportsBatch' | 'maxFiles' | 'acceptedFormats' | 'outputFormats' | 'icon'> & {
  icon?: typeof FileImage;
  maxFiles?: number;
  acceptedFormats?: string[];
  outputFormats?: string[];
  supportsBatch?: boolean;
}): ToolDefinition => ({
  ...def,
  category: def.category as ToolDefinition['category'],
  icon: def.icon ?? CATEGORY_ICONS[def.category as string] ?? FileText,
  component: () => import('../components/tools/ComingSoonTool').then(m => ({ default: m.default })),
  comingSoon: true,
  processingMode: 'local',
  supportsBatch: def.supportsBatch ?? false,
  maxFiles: def.maxFiles ?? 1,
  acceptedFormats: def.acceptedFormats ?? [],
  outputFormats: def.outputFormats ?? [],
  seo: def.seo,
});

export const TOOL_REGISTRY: ToolDefinition[] = [
  // ============================ IMAGE (12) ============================
  { id: 'png-to-jpg', slug: 'png-to-jpg', name: 'PNG to JPG', description: 'Convert PNG images to JPG.', category: 'image', icon: FileImage, maxFiles: 50, acceptedFormats: ['png'], outputFormats: ['jpg'], supportsBatch: true, seo: { title: 'PNG to JPG', description: 'Convert PNG to JPG', keywords: ['png to jpg'] }, component: () => import('../components/tools/ImageConverterTool').then(m => ({ default: m.default })) },
  soon({ id: 'jpg-to-png', slug: 'jpg-to-png', name: 'JPG to PNG', description: 'Convert JPG images to PNG.', category: 'image', maxFiles: 50, acceptedFormats: ['jpg', 'jpeg'], outputFormats: ['png'], supportsBatch: true, seo: { title: 'JPG to PNG', description: 'Convert JPG to PNG', keywords: ['jpg to png'] } }),
  soon({ id: 'webp-to-jpg', slug: 'webp-to-jpg', name: 'WebP to JPG', description: 'Convert WebP images to JPG.', category: 'image', maxFiles: 50, acceptedFormats: ['webp'], outputFormats: ['jpg'], supportsBatch: true, seo: { title: 'WebP to JPG', description: 'Convert WebP to JPG', keywords: ['webp to jpg'] } }),
  soon({ id: 'jpg-to-webp', slug: 'jpg-to-webp', name: 'JPG to WebP', description: 'Convert JPG images to WebP.', category: 'image', maxFiles: 50, acceptedFormats: ['jpg', 'jpeg'], outputFormats: ['webp'], supportsBatch: true, seo: { title: 'JPG to WebP', description: 'Convert JPG to WebP', keywords: ['jpg to webp'] } }),
  soon({ id: 'png-to-webp', slug: 'png-to-webp', name: 'PNG to WebP', description: 'Convert PNG images to WebP.', category: 'image', maxFiles: 50, acceptedFormats: ['png'], outputFormats: ['webp'], supportsBatch: true, seo: { title: 'PNG to WebP', description: 'Convert PNG to WebP', keywords: ['png to webp'] } }),
  soon({ id: 'webp-to-png', slug: 'webp-to-png', name: 'WebP to PNG', description: 'Convert WebP images to PNG.', category: 'image', maxFiles: 50, acceptedFormats: ['webp'], outputFormats: ['png'], supportsBatch: true, seo: { title: 'WebP to PNG', description: 'Convert WebP to PNG', keywords: ['webp to png'] } }),
  soon({ id: 'bmp-to-png', slug: 'bmp-to-png', name: 'BMP to PNG', description: 'Convert BMP images to PNG.', category: 'image', maxFiles: 50, acceptedFormats: ['bmp'], outputFormats: ['png'], supportsBatch: true, seo: { title: 'BMP to PNG', description: 'Convert BMP to PNG', keywords: ['bmp to png'] } }),
  soon({ id: 'tiff-to-jpg', slug: 'tiff-to-jpg', name: 'TIFF to JPG', description: 'Convert TIFF images to JPG.', category: 'image', maxFiles: 50, acceptedFormats: ['tiff', 'tif'], outputFormats: ['jpg'], supportsBatch: true, seo: { title: 'TIFF to JPG', description: 'Convert TIFF to JPG', keywords: ['tiff to jpg'] } }),
  soon({ id: 'gif-to-png', slug: 'gif-to-png', name: 'GIF to PNG', description: 'Convert GIF to PNG.', category: 'image', maxFiles: 50, acceptedFormats: ['gif'], outputFormats: ['png'], supportsBatch: true, seo: { title: 'GIF to PNG', description: 'Convert GIF to PNG', keywords: ['gif to png'] } }),
  soon({ id: 'heic-to-jpg', slug: 'heic-to-jpg', name: 'HEIC to JPG', description: 'Convert HEIC images to JPG.', category: 'image', maxFiles: 50, acceptedFormats: ['heic'], outputFormats: ['jpg'], supportsBatch: true, seo: { title: 'HEIC to JPG', description: 'Convert HEIC to JPG', keywords: ['heic to jpg'] } }),
  { id: 'compress-image', slug: 'compress-image', name: 'Image Compressor', description: 'Compress images.', category: 'image', icon: Gauge, maxFiles: 50, acceptedFormats: ['jpg', 'jpeg', 'png', 'webp'], outputFormats: ['jpg', 'png', 'webp'], supportsBatch: true, seo: { title: 'Image Compressor', description: 'Compress images', keywords: ['compress image'] }, component: () => import('../components/tools/CompressImageTool').then(m => ({ default: m.default })) },
  { id: 'grayscale-image', slug: 'grayscale-image', name: 'Grayscale Image', description: 'Convert to Grayscale.', category: 'image', icon: Palette, maxFiles: 50, acceptedFormats: ['jpg', 'jpeg', 'png', 'webp'], outputFormats: ['jpg', 'png', 'webp'], supportsBatch: true, seo: { title: 'Grayscale Image', description: 'Grayscale images', keywords: ['grayscale'] }, component: () => import('../components/tools/GrayscaleTool').then(m => ({ default: m.default })) },

  // ============================ PDF (10) ============================
  { id: 'img-to-pdf', slug: 'image-to-pdf', name: 'Image to PDF', description: 'Convert images to PDF.', category: 'pdf', icon: FileImage, maxFiles: 50, acceptedFormats: ['jpg', 'jpeg', 'png', 'webp'], outputFormats: ['pdf'], supportsBatch: true, seo: { title: 'Image to PDF', description: 'Convert images to PDF', keywords: ['img to pdf'] }, component: () => import('../components/tools/ImgToPdfTool').then(m => ({ default: m.default })) },
  { id: 'pdf-to-img', slug: 'pdf-to-images', name: 'PDF to Images', description: 'Convert PDF to images.', category: 'pdf', icon: FileImage, maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['jpg', 'png'], supportsBatch: false, seo: { title: 'PDF to Images', description: 'Convert PDF to images', keywords: ['pdf to img'] }, component: () => import('../components/tools/PdfToImgTool').then(m => ({ default: m.default })) },
  soon({ id: 'html-to-pdf', slug: 'html-to-pdf', name: 'HTML to PDF', description: 'HTML to PDF.', category: 'pdf', maxFiles: 1, acceptedFormats: ['html'], outputFormats: ['pdf'], seo: { title: 'HTML to PDF', description: 'HTML to PDF', keywords: ['html to pdf'] } }),
  soon({ id: 'pdf-to-html', slug: 'pdf-to-html', name: 'PDF to HTML', description: 'PDF to HTML.', category: 'pdf', maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['html'], seo: { title: 'PDF to HTML', description: 'PDF to HTML', keywords: ['pdf to html'] } }),
  soon({ id: 'pdf-to-jpg', slug: 'pdf-to-jpg', name: 'PDF to JPG', description: 'PDF to JPG.', category: 'pdf', maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['jpg'], seo: { title: 'PDF to JPG', description: 'PDF to JPG', keywords: ['pdf to jpg'] } }),
  soon({ id: 'pdf-to-png', slug: 'pdf-to-png', name: 'PDF to PNG', description: 'PDF to PNG.', category: 'pdf', maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['png'], seo: { title: 'PDF to PNG', description: 'PDF to PNG', keywords: ['pdf to png'] } }),
  soon({ id: 'compress-pdf', slug: 'compress-pdf', name: 'Compress PDF', description: 'Compress PDF.', category: 'pdf', maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['pdf'], seo: { title: 'Compress PDF', description: 'Compress PDF', keywords: ['compress pdf'] } }),
  { id: 'grayscale-pdf', slug: 'grayscale-pdf', name: 'Grayscale PDF', description: 'Grayscale PDF.', category: 'pdf', icon: Palette, maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['pdf'], seo: { title: 'Grayscale PDF', description: 'Grayscale PDF', keywords: ['grayscale pdf'] }, component: () => import('../components/tools/GrayscaleTool').then(m => ({ default: m.default })) },
  { id: 'merge', slug: 'merge-pdf', name: 'Merge PDF', description: 'Merge PDF.', category: 'pdf', icon: Combine, maxFiles: 10, acceptedFormats: ['pdf'], outputFormats: ['pdf'], supportsBatch: true, seo: { title: 'Merge PDF', description: 'Merge PDF', keywords: ['merge pdf'] }, component: () => import('../components/tools/MergeTool').then(m => ({ default: m.default })) },
  { id: 'split', slug: 'split-pdf', name: 'Split PDF', description: 'Split PDF.', category: 'pdf', icon: Scissors, maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['pdf'], seo: { title: 'Split PDF', description: 'Split PDF', keywords: ['split pdf'] }, component: () => import('../components/tools/SplitTool').then(m => ({ default: m.default })) },

  // ============================ DOCUMENT (10) ============================
  soon({ id: 'docx-to-pdf', slug: 'docx-to-pdf', name: 'DOCX to PDF', description: 'DOCX to PDF.', category: 'document', maxFiles: 1, acceptedFormats: ['docx'], outputFormats: ['pdf'], seo: { title: 'DOCX to PDF', description: 'DOCX to PDF', keywords: ['docx to pdf'] } }),
  soon({ id: 'pdf-to-docx', slug: 'pdf-to-docx', name: 'PDF to DOCX', description: 'PDF to DOCX.', category: 'document', maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['docx'], seo: { title: 'PDF to DOCX', description: 'PDF to DOCX', keywords: ['pdf to docx'] } }),
  { id: 'text-to-pdf', slug: 'text-to-pdf', name: 'TXT to PDF', description: 'TXT to PDF.', category: 'document', icon: Type, maxFiles: 1, acceptedFormats: ['txt'], outputFormats: ['pdf'], seo: { title: 'TXT to PDF', description: 'TXT to PDF', keywords: ['txt to pdf'] }, component: () => import('../components/tools/TextToPdfTool').then(m => ({ default: m.default })) },
  soon({ id: 'pdf-to-txt', slug: 'pdf-to-txt', name: 'PDF to TXT', description: 'PDF to TXT.', category: 'document', maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['txt'], seo: { title: 'PDF to TXT', description: 'PDF to TXT', keywords: ['pdf to txt'] } }),
  soon({ id: 'html-to-docx', slug: 'html-to-docx', name: 'HTML to DOCX', description: 'HTML to DOCX.', category: 'document', maxFiles: 1, acceptedFormats: ['html'], outputFormats: ['docx'], seo: { title: 'HTML to DOCX', description: 'HTML to DOCX', keywords: ['html to docx'] } }),
  soon({ id: 'docx-to-html', slug: 'docx-to-html', name: 'DOCX to HTML', description: 'DOCX to HTML.', category: 'document', maxFiles: 1, acceptedFormats: ['docx'], outputFormats: ['html'], seo: { title: 'DOCX to HTML', description: 'DOCX to HTML', keywords: ['docx to html'] } }),
  soon({ id: 'markdown-to-pdf', slug: 'markdown-to-pdf', name: 'Markdown to PDF', description: 'Markdown to PDF.', category: 'document', maxFiles: 1, acceptedFormats: ['md'], outputFormats: ['pdf'], seo: { title: 'Markdown to PDF', description: 'Markdown to PDF', keywords: ['md to pdf'] } }),
  soon({ id: 'pdf-to-markdown', slug: 'pdf-to-markdown', name: 'PDF to Markdown', description: 'PDF to Markdown.', category: 'document', maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['md'], seo: { title: 'PDF to Markdown', description: 'PDF to Markdown', keywords: ['pdf to md'] } }),
  soon({ id: 'epub-to-pdf', slug: 'epub-to-pdf', name: 'EPUB to PDF', description: 'EPUB to PDF.', category: 'document', maxFiles: 1, acceptedFormats: ['epub'], outputFormats: ['pdf'], seo: { title: 'EPUB to PDF', description: 'EPUB to PDF', keywords: ['epub to pdf'] } }),
  soon({ id: 'pdf-to-epub', slug: 'pdf-to-epub', name: 'PDF to EPUB', description: 'PDF to EPUB.', category: 'document', maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['epub'], seo: { title: 'PDF to EPUB', description: 'PDF to EPUB', keywords: ['pdf to epub'] } }),

  // ============================ SPREADSHEET (10) ============================
  soon({ id: 'excel-to-pdf', slug: 'excel-to-pdf', name: 'Excel to PDF', description: 'Excel to PDF.', category: 'spreadsheet', maxFiles: 1, acceptedFormats: ['xlsx'], outputFormats: ['pdf'], seo: { title: 'Excel to PDF', description: 'Excel to PDF', keywords: ['excel to pdf'] } }),
  soon({ id: 'pdf-to-excel', slug: 'pdf-to-excel', name: 'PDF to Excel', description: 'PDF to Excel.', category: 'spreadsheet', maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['xlsx'], seo: { title: 'PDF to Excel', description: 'PDF to Excel', keywords: ['pdf to excel'] } }),
  soon({ id: 'csv-to-excel', slug: 'csv-to-excel', name: 'CSV to Excel', description: 'CSV to Excel.', category: 'spreadsheet', maxFiles: 1, acceptedFormats: ['csv'], outputFormats: ['xlsx'], seo: { title: 'CSV to Excel', description: 'CSV to Excel', keywords: ['csv to excel'] } }),
  soon({ id: 'excel-to-csv', slug: 'excel-to-csv', name: 'Excel to CSV', description: 'Excel to CSV.', category: 'spreadsheet', maxFiles: 1, acceptedFormats: ['xlsx'], outputFormats: ['csv'], seo: { title: 'Excel to CSV', description: 'Excel to CSV', keywords: ['excel to csv'] } }),
  soon({ id: 'csv-to-json', slug: 'csv-to-json', name: 'CSV to JSON', description: 'CSV to JSON.', category: 'spreadsheet', maxFiles: 1, acceptedFormats: ['csv'], outputFormats: ['json'], seo: { title: 'CSV to JSON', description: 'CSV to JSON', keywords: ['csv to json'] } }),
  soon({ id: 'json-to-csv', slug: 'json-to-csv', name: 'JSON to CSV', description: 'JSON to CSV.', category: 'spreadsheet', maxFiles: 1, acceptedFormats: ['json'], outputFormats: ['csv'], seo: { title: 'JSON to CSV', description: 'JSON to CSV', keywords: ['json to csv'] } }),
  soon({ id: 'excel-to-json', slug: 'excel-to-json', name: 'Excel to JSON', description: 'Excel to JSON.', category: 'spreadsheet', maxFiles: 1, acceptedFormats: ['xlsx'], outputFormats: ['json'], seo: { title: 'Excel to JSON', description: 'Excel to JSON', keywords: ['excel to json'] } }),
  soon({ id: 'json-to-excel', slug: 'json-to-excel', name: 'JSON to Excel', description: 'JSON to Excel.', category: 'spreadsheet', maxFiles: 1, acceptedFormats: ['json'], outputFormats: ['xlsx'], seo: { title: 'JSON to Excel', description: 'JSON to Excel', keywords: ['json to excel'] } }),
  soon({ id: 'tsv-to-csv', slug: 'tsv-to-csv', name: 'TSV to CSV', description: 'TSV to CSV.', category: 'spreadsheet', maxFiles: 1, acceptedFormats: ['tsv'], outputFormats: ['csv'], seo: { title: 'TSV to CSV', description: 'TSV to CSV', keywords: ['tsv to csv'] } }),
  soon({ id: 'csv-to-tsv', slug: 'csv-to-tsv', name: 'CSV to TSV', description: 'CSV to TSV.', category: 'spreadsheet', maxFiles: 1, acceptedFormats: ['csv'], outputFormats: ['tsv'], seo: { title: 'CSV to TSV', description: 'CSV to TSV', keywords: ['csv to tsv'] } }),

  // ============================ PRESENTATION (10) ============================
  soon({ id: 'pptx-to-pdf', slug: 'pptx-to-pdf', name: 'PPTX to PDF', description: 'PPTX to PDF.', category: 'presentation', maxFiles: 1, acceptedFormats: ['pptx'], outputFormats: ['pdf'], seo: { title: 'PPTX to PDF', description: 'PPTX to PDF', keywords: ['pptx to pdf'] } }),
  soon({ id: 'pdf-to-pptx', slug: 'pdf-to-pptx', name: 'PDF to PPTX', description: 'PDF to PPTX.', category: 'presentation', maxFiles: 1, acceptedFormats: ['pdf'], outputFormats: ['pptx'], seo: { title: 'PDF to PPTX', description: 'PDF to PPTX', keywords: ['pdf to pptx'] } }),
  soon({ id: 'pptx-to-images', slug: 'pptx-to-images', name: 'PPTX to Images', description: 'PPTX to Images.', category: 'presentation', maxFiles: 1, acceptedFormats: ['pptx'], outputFormats: ['png'], seo: { title: 'PPTX to Images', description: 'PPTX to Images', keywords: ['pptx to images'] } }),
  soon({ id: 'images-to-pptx', slug: 'images-to-pptx', name: 'Images to PPTX', description: 'Images to PPTX.', category: 'presentation', maxFiles: 50, acceptedFormats: ['jpg', 'png'], outputFormats: ['pptx'], supportsBatch: true, seo: { title: 'Images to PPTX', description: 'Images to PPTX', keywords: ['images to pptx'] } }),
  soon({ id: 'pptx-to-html', slug: 'pptx-to-html', name: 'PPTX to HTML', description: 'PPTX to HTML.', category: 'presentation', maxFiles: 1, acceptedFormats: ['pptx'], outputFormats: ['html'], seo: { title: 'PPTX to HTML', description: 'PPTX to HTML', keywords: ['pptx to html'] } }),
  soon({ id: 'html-to-pptx', slug: 'html-to-pptx', name: 'HTML to PPTX', description: 'HTML to PPTX.', category: 'presentation', maxFiles: 1, acceptedFormats: ['html'], outputFormats: ['pptx'], seo: { title: 'HTML to PPTX', description: 'HTML to PPTX', keywords: ['html to pptx'] } }),
  soon({ id: 'odp-to-pptx', slug: 'odp-to-pptx', name: 'ODP to PPTX', description: 'ODP to PPTX.', category: 'presentation', maxFiles: 1, acceptedFormats: ['odp'], outputFormats: ['pptx'], seo: { title: 'ODP to PPTX', description: 'ODP to PPTX', keywords: ['odp to pptx'] } }),
  soon({ id: 'pptx-to-odp', slug: 'pptx-to-odp', name: 'PPTX to ODP', description: 'PPTX to ODP.', category: 'presentation', maxFiles: 1, acceptedFormats: ['pptx'], outputFormats: ['odp'], seo: { title: 'PPTX to ODP', description: 'PPTX to ODP', keywords: ['pptx to odp'] } }),
  soon({ id: 'pptx-to-png', slug: 'pptx-to-png', name: 'PPTX to PNG', description: 'PPTX to PNG.', category: 'presentation', maxFiles: 1, acceptedFormats: ['pptx'], outputFormats: ['png'], seo: { title: 'PPTX to PNG', description: 'PPTX to PNG', keywords: ['pptx to png'] } }),
  soon({ id: 'pptx-to-jpg', slug: 'pptx-to-jpg', name: 'PPTX to JPG', description: 'PPTX to JPG.', category: 'presentation', maxFiles: 1, acceptedFormats: ['pptx'], outputFormats: ['jpg'], seo: { title: 'PPTX to JPG', description: 'PPTX to JPG', keywords: ['pptx to jpg'] } }),
];

export const TOOL_MAP: Record<string, ToolDefinition> = Object.fromEntries(
  TOOL_REGISTRY.map((t) => [t.slug, t])
);

export const getToolBySlug = (slug: string): ToolDefinition | undefined => TOOL_MAP[slug];

export const getActiveTools = (): ToolDefinition[] => TOOL_REGISTRY;

export const getComingSoonTools = (): ToolDefinition[] => TOOL_REGISTRY.filter((t) => t.comingSoon);

export const getPopularTools = (): ToolDefinition[] => TOOL_REGISTRY.filter((t) => t.isPopular && !t.comingSoon);

export const getNewTools = (): ToolDefinition[] => TOOL_REGISTRY.filter((t) => t.isNew && !t.comingSoon);

export const getToolsByCategory = (category: string): ToolDefinition[] =>
  TOOL_REGISTRY.filter((t) => t.category === category);

export const searchTools = (query: string): ToolDefinition[] => {
  const q = query.toLowerCase().trim();
  if (!q) return TOOL_REGISTRY;
  return TOOL_REGISTRY.filter((t) => {
    const haystack = [t.name, t.description, t.category, ...(t.searchTerms || [])]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
};
