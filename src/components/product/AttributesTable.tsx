import React from 'react';
import { ProductAttributes } from '../../types';

interface AttributesTableProps {
  attributes?: ProductAttributes;
  sku: string;
}

export const AttributesTable: React.FC<AttributesTableProps> = ({ attributes, sku }) => {
  const specs = [
    { label: 'Item SKU / Tag', value: sku },
    { label: 'Material & Origin', value: attributes?.material || '100% Genuine Natural Minerals' },
    { label: 'Primary Stone Type', value: attributes?.stoneType || 'Natural Healing Crystal' },
    { label: 'Associated Chakra', value: attributes?.chakra || 'All Energy Vortexes' },
    { label: 'Approximate Weight', value: attributes?.weight || 'Natural Specimen' },
    { label: 'Sizing & Adjustment', value: attributes?.adjustable ? 'Adjustable / Stretch Fit' : 'Fixed Sacred Geometry' },
    { label: 'Consecration', value: 'Vedic Prana Pratishtha Energized' },
  ];

  return (
    <div
      style={{
        border: '1px solid var(--line-hairline)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        background: 'var(--card-bg)',
      }}
    >
      <div style={{ padding: '0.85rem 1.25rem', background: 'var(--ivory-raised)', borderBottom: '1px solid var(--line-hairline)' }}>
        <h4 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--ink)' }}>Crystal Specifications & Sacred Properties</h4>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
        <tbody>
          {specs.map((spec, index) => (
            <tr
              key={spec.label}
              style={{
                borderBottom: index < specs.length - 1 ? '1px solid var(--line-subtle)' : 'none',
                background: index % 2 === 0 ? 'var(--card-bg)' : 'var(--ivory-base)',
              }}
            >
              <td style={{ padding: '0.75rem 1.25rem', color: 'var(--stone-muted)', width: '38%', fontWeight: 500 }}>
                {spec.label}
              </td>
              <td className="font-mono" style={{ padding: '0.75rem 1.25rem', color: 'var(--ink)', fontWeight: 500 }}>
                {spec.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttributesTable;
