'use client'

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2 } from 'lucide-react';
import { CustomField } from '@/types/order';

interface CustomFieldManagerProps {
  fields: CustomField[];
  onFieldsChange: (fields: CustomField[]) => void;
}

export default function CustomFieldManager({ fields, onFieldsChange }: CustomFieldManagerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const addField = () => {
    onFieldsChange([...fields, { label: '', fieldName: '', value: '', type: 'text' }]);
  };

  const removeField = (index: number) => {
    onFieldsChange(fields.filter((_, i) => i !== index));
  };

  const updateField = (index: number, field: keyof CustomField, val: string) => {
    const updated = [...fields];
    const current = updated[index];

    if (field === 'value') {
      updated[index].value = current.type === 'number' ? (parseFloat(val) || 0) : val;
    } else if (field === 'type') {
      updated[index].type = val as 'text' | 'number';
      if (val === 'number' && typeof current.value === 'string') {
        current.value = parseFloat(current.value) || 0;
      }
      if (val === 'text' && typeof current.value === 'number') {
        current.value = current.value.toString();
      }
    } else {
      updated[index][field] = val;
      if (field === 'fieldName') {
        updated[index].label = val;
      }
    }
    onFieldsChange(updated);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
      if (open && fields.length === 0) {
        onFieldsChange([{ label: '', fieldName: '', value: '', type: 'text' }]);
      }
    }}>
      <DialogTrigger asChild>
        <Button variant="default" className="bg-primary py-2.5 text-white hover:shadow-lg">
          Manage Custom Fields
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-4xl rounded-[32px] p-0 border-none gap-0">


        <div className="bg-slate-800 py-4 px-6 rounded-t-[32px] shadow-md relative">
          <DialogHeader>
            <DialogTitle className="text-lg font-medium text-white drop-shadow-sm">
              Create/Add Custom Field
            </DialogTitle>
          </DialogHeader>
        </div>


        <div className="element space-y-6 py-2 px-6 bg-white border-b rounded-b-[32px] overflow-y-auto max-h-[400px]">
          {fields.map((field, index) => (
            <div key={index} className="flex gap-4 items-end p-4 rounded-lg">
              <div className="flex-1">
                <label className="text-sm font-medium text-[#002b49] mb-1 block">Field Name</label>
                <input
                  type="text"
                  value={field.fieldName}
                  onChange={(e) => updateField(index, 'fieldName', e.target.value)}
                  className="w-full rounded-md border border-blue-200 bg-white p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-10"
                  placeholder="field_name"
                />
              </div>

              <div className="flex-1">
                <label className="text-sm font-medium text-[#002b49] mb-1 block">Type</label>
                <Select
                  value={field.type}
                  onValueChange={(value) => updateField(index, 'type', value)}
                >
                  <SelectTrigger className="w-full rounded-md border text-gray-400 border-blue-200 bg-white p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-10">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="text">Text</SelectItem>
                    <SelectItem value="number">Number</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1">
                <label className="text-sm font-medium text-[#002b49] mb-1 block">Value</label>
                <input
                  type={field.type}
                  value={field.value.toString()}
                  onChange={(e) => updateField(index, 'value', e.target.value)}
                  className="w-full rounded-md border border-blue-200 bg-white p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-10"
                  placeholder={field.type === 'number' ? 'Enter a number' : 'name in your area'}
                />
              </div>

              <Button
                onClick={() => removeField(index)}
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-full text-red-500 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-5 w-5" />
              </Button>
            </div>
          ))}

          <div className="flex gap-3 pt-4">
            <Button
              variant="default"
              onClick={addField}
              className="flex-1 bg-primary py-2.5 text-white font-medium"
            >
              Add custom fields
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="flex-1  py-2.5 "
            >
              Save & Close
            </Button>
          </div>
        </div>

      </DialogContent>

    </Dialog>
  );
}