import React from 'react';
import { CheckCircle } from 'lucide-react';

interface ChecklistProps {
  items: {
    title: string;
    description: string;
  }[];
}

const Checklist: React.FC<ChecklistProps> = ({ items }) => {
  return (
    <ul className="space-y-4">
      {items.map((item, index) => (
        <li key={index} className="flex items-start p-4 bg-white rounded-lg border">
          <CheckCircle className="w-6 h-6 text-green-500 mr-4 mt-1 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-primary">{item.title}</h4>
            <p className="text-gray-600 text-sm">{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Checklist;
