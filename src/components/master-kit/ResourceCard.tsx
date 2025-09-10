import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

interface ResourceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  ctaText: string;
  tag: string;
  onClick?: () => void;
  href?: string;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ icon, title, description, ctaText, tag, onClick, href }) => {
  const tagColors: { [key: string]: string } = {
    'PDF': 'bg-red-100 text-red-800',
    'Canva': 'bg-purple-100 text-purple-800',
    'Spreadsheet': 'bg-green-100 text-green-800',
    'Panduan': 'bg-blue-100 text-blue-800',
    'Checklist': 'bg-yellow-100 text-yellow-800',
    'Interaktif': 'bg-indigo-100 text-indigo-800',
    'Template': 'bg-pink-100 text-pink-800',
    'Visual': 'bg-teal-100 text-teal-800',
  };

  const cardContent = (
    <motion.div
      className="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col p-6 border border-gray-200 hover:border-accent transition-colors duration-300 group"
      whileHover={{ y: -5 }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
          {icon}
        </div>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${tagColors[tag] || 'bg-gray-100 text-gray-800'}`}>
          {tag}
        </span>
      </div>
      <h3 className="text-lg font-bold text-primary mb-2 flex-grow">{title}</h3>
      <p className="text-base-content text-sm mb-4">{description}</p>
      <Button
        variant="outline"
        size="sm"
        className="w-full mt-auto group-hover:bg-accent group-hover:text-white transition-colors duration-300"
        onClick={onClick}
      >
        <span>{ctaText}</span>
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full">
        {cardContent}
      </a>
    );
  }

  return cardContent;
};

export default ResourceCard;
