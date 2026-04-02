import React from 'react';
import { Card } from '@/components/ui/card';

interface TableColumn {
  key: string;
  label: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface Props {
  data: any[];
  columns: TableColumn[];
  mobileCardLayout?: (item: any) => React.ReactNode;
}

export function ResponsiveTable({ data, columns, mobileCardLayout }: Props) {
  return (
    <>
      {/* Desktop view - hidden on mobile */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="p-3 text-left text-sm font-semibold">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                {columns.map((col) => (
                  <td key={col.key} className="p-3 text-sm">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile view - hidden on desktop */}
      <div className="md:hidden space-y-3">
        {data.map((item, idx) => (
          <Card key={idx} className="p-4">
            {mobileCardLayout ? (
              mobileCardLayout(item)
            ) : (
              <div className="space-y-2">
                {columns.map((col) => (
                  <div key={col.key} className="flex justify-between">
                    <span className="text-sm font-medium text-gray-600">
                      {col.label}:
                    </span>
                    <span className="text-sm font-semibold">
                      {col.render
                        ? col.render(item[col.key], item)
                        : item[col.key]}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>
    </>
  );
}