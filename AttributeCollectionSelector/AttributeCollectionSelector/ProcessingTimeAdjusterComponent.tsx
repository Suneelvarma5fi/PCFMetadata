import * as React from 'react';

export interface IProcessingTimeAdjusterProps {
    value: number;
    disabled: boolean;
    isEditable: boolean;
    allowDirectEdit: boolean;
    showLabel: boolean;
    fieldLabel: string;
    onChange: (newValue: number) => void;
}

// --- Styles ---

const outerContainer: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    overflow: 'hidden',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    width: '100%',
    boxSizing: 'border-box',
    height: '40px'
};

const labelSection: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 16px',
    backgroundColor: '#eff6ff',
    color: '#1e40af',
    fontWeight: 600,
    fontSize: '13px',
    whiteSpace: 'nowrap',
    height: '100%',
    borderRight: '1px solid #d1d5db'
};

const interactiveGroup: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    height: '100%',
    backgroundColor: '#f8fafc'
};

const valueDisplayStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 20px',
    minWidth: '70px',
    fontWeight: 600,
    fontSize: '15px',
    color: '#1e293b',
    height: '100%',
    backgroundColor: '#ffffff',
    borderRight: '1px solid #e2e8f0'
};

const valueInputStyle: React.CSSProperties = {
    width: '70px',
    height: '100%',
    border: 'none',
    borderRight: '1px solid #e2e8f0',
    outline: 'none',
    textAlign: 'center',
    fontWeight: 600,
    fontSize: '15px',
    color: '#1e293b',
    backgroundColor: '#ffffff',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    padding: '0 8px',
    boxSizing: 'border-box'
};

const valueInputDisabledStyle: React.CSSProperties = {
    ...valueInputStyle,
    backgroundColor: '#f8fafc',
    color: '#94a3b8',
    cursor: 'not-allowed'
};

const buttonGroup: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
    gap: '4px',
    padding: '4px 6px'
};

const baseButtonStyle: React.CSSProperties = {
    minWidth: '48px',
    height: '30px',
    border: '1px solid #2563eb',
    borderRadius: '4px',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    fontWeight: 600,
    fontSize: '13px',
    cursor: 'pointer',
    padding: '0 10px',
    transition: 'background-color 0.15s ease, box-shadow 0.15s ease',
    lineHeight: '30px',
    textAlign: 'center' as const,
    userSelect: 'none' as const
};

const disabledButtonStyle: React.CSSProperties = {
    ...baseButtonStyle,
    backgroundColor: '#93c5fd',
    borderColor: '#93c5fd',
    color: '#e0e7ff',
    cursor: 'not-allowed',
    boxShadow: 'none'
};

// --- Component ---

export const ProcessingTimeAdjusterComponent: React.FC<IProcessingTimeAdjusterProps> = (props) => {
    const { value, disabled, isEditable, allowDirectEdit, showLabel, fieldLabel, onChange } = props;

    const [editValue, setEditValue] = React.useState<string>('');
    const [isEditing, setIsEditing] = React.useState<boolean>(false);

    const isInteractive = !disabled && isEditable;
    const canDirectEdit = isInteractive && allowDirectEdit;

    const handleAdjust = React.useCallback(
        (delta: number) => {
            if (!isInteractive) return;
            const newValue = Math.round((value + delta) * 100) / 100;
            onChange(newValue);
        },
        [value, isInteractive, onChange]
    );

    const handleDirectEditStart = () => {
        if (!canDirectEdit) return;
        setEditValue(value != null ? value.toString() : '0');
        setIsEditing(true);
    };

    const handleDirectEditCommit = () => {
        setIsEditing(false);
        const parsed = parseFloat(editValue);
        if (!isNaN(parsed)) {
            const rounded = Math.round(parsed * 100) / 100;
            onChange(rounded);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleDirectEditCommit();
        } else if (e.key === 'Escape') {
            setIsEditing(false);
        }
    };

    const buttons: { label: string; delta: number }[] = [
        { label: '-1', delta: -1 },
        { label: '-0.5', delta: -0.5 },
        { label: '+0.5', delta: 0.5 },
        { label: '+1', delta: 1 }
    ];

    const displayValue = value != null ? value.toFixed(2) : '0.00';

    return (
        <div style={outerContainer}>
            {/* Label */}
            {showLabel && <div style={labelSection}>{fieldLabel}</div>}

            {/* Interactive group */}
            <div style={interactiveGroup}>
                {/* Value display / input */}
                {isEditing ? (
                    <input
                        type="number"
                        step="0.01"
                        style={valueInputStyle}
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onBlur={handleDirectEditCommit}
                        onKeyDown={handleKeyDown}
                        autoFocus
                    />
                ) : canDirectEdit ? (
                    <input
                        type="text"
                        readOnly
                        style={valueInputStyle}
                        value={displayValue}
                        onClick={handleDirectEditStart}
                        title="Click to edit value directly"
                    />
                ) : (
                    <div style={valueDisplayStyle}>{displayValue}</div>
                )}

                {/* Buttons */}
                <div style={buttonGroup}>
                    {buttons.map((btn) => (
                        <button
                            key={btn.label}
                            style={isInteractive ? baseButtonStyle : disabledButtonStyle}
                            disabled={!isInteractive}
                            onClick={() => handleAdjust(btn.delta)}
                            onMouseEnter={(e) => {
                                if (isInteractive) {
                                    e.currentTarget.style.backgroundColor = '#1d4ed8';
                                    e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.2)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (isInteractive) {
                                    e.currentTarget.style.backgroundColor = '#2563eb';
                                    e.currentTarget.style.boxShadow = 'none';
                                }
                            }}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
