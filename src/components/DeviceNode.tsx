import { useState } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Settings } from 'lucide-react';
import type { DeviceData } from '../store/topologyStore';
import { useTopology } from '../store/topologyStore';
import { DEVICE_COLORS, DeviceIcon } from '../icons/DeviceIcons';

export default function DeviceNode({ id, data, selected }: NodeProps) {
  const d = data as DeviceData;
  const accent = DEVICE_COLORS[d.deviceType] || '#64748b';
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(d.hostname);
  const update = useTopology((s) => s.updateDevice);

  return (
    <div
      className={`device-node ${selected ? 'selected' : ''}`}
      style={{
        borderTopColor: accent,
        borderTopWidth: '2.5px',
      }}
    >
      <Handle type="target" position={Position.Top} />
      <div
        className="node-icon"
        style={{
          width: 44,
          height: 44,
          borderRadius: 11,
          background: `radial-gradient(circle at 30% 25%, ${accent}33, ${accent}10 75%)`,
          boxShadow: `inset 0 0 0 1px ${accent}44, 0 4px 12px ${accent}22`,
        }}
      >
        <DeviceIcon type={d.deviceType} customIcon={d.icon} size={34} />
      </div>
      <div className="node-copy">
        {editing ? (
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => {
              update(id, { hostname: name.trim() || d.hostname });
              setEditing(false);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                update(id, { hostname: name.trim() || d.hostname });
                setEditing(false);
              }
              if (e.key === 'Escape') setEditing(false);
            }}
          />
        ) : (
          <b onDoubleClick={() => setEditing(true)} title="Double-click to rename">
            {d.hostname}
          </b>
        )}
        <span style={{ color: accent }}>{d.deviceType}</span>
        {d.ip && <small>{d.ip}</small>}
      </div>
      {d.config && (
        <span className="config-dot" title="Configuration saved">
          <Settings size={11} />
        </span>
      )}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
