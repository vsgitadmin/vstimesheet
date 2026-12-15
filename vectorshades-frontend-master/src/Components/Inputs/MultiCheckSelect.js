import React, { useState } from 'react'
import OutsideClickHandler from 'react-outside-click-handler'

// Compact multi-select: looks like a normal select, opens a checkbox list.
// value / onChange use a comma-separated string (how software is stored).
function MultiCheckSelect({ options, defaultValue = '', placeholder = 'Select', onChange }) {
    const toList = (v) => (Array.isArray(v) ? v : String(v || '').split(','))
        .map((s) => s.trim()).filter(Boolean)
    const [selected, setSelected] = useState(toList(defaultValue))
    const [open, setOpen] = useState(false)
    const uniqueOptions = [...new Set(options)]

    const toggle = (opt) => {
        const next = selected.includes(opt) ? selected.filter((s) => s !== opt) : [...selected, opt]
        setSelected(next)
        onChange && onChange(next.join(','))
    }

    return (
        <OutsideClickHandler onOutsideClick={() => setOpen(false)}>
            <div style={{ position: 'relative', width: '100%' }}>
                <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setOpen((o) => !o)}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen((o) => !o))}
                    title={selected.join(', ')}
                    style={{
                        marginTop: 3, fontSize: 16, padding: '7px 28px 7px 7px', border: '2px solid grey',
                        borderRadius: 5, width: '100%', height: '2.5rem', boxSizing: 'border-box',
                        background: 'white', cursor: 'pointer', whiteSpace: 'nowrap', overflow: 'hidden',
                        textOverflow: 'ellipsis', position: 'relative', color: selected.length ? 'inherit' : 'grey'
                    }}
                >
                    {selected.length ? selected.join(', ') : placeholder}
                    <span style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', fontSize: 12, color: '#555' }}>▼</span>
                </div>
                {open && (
                    <div style={{
                        position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 20, background: 'white',
                        border: '1px solid #ccc', borderRadius: 5, marginTop: 2, maxHeight: 220, overflowY: 'auto',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                    }}>
                        {uniqueOptions.map((opt) => (
                            <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', cursor: 'pointer', fontSize: 15 }}>
                                <input
                                    type="checkbox"
                                    checked={selected.includes(opt)}
                                    onChange={() => toggle(opt)}
                                    style={{ width: 'auto', margin: 0, padding: 0 }}
                                />
                                {opt}
                            </label>
                        ))}
                    </div>
                )}
            </div>
        </OutsideClickHandler>
    )
}

export default MultiCheckSelect
