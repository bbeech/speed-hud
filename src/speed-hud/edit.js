import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls, PanelColorSettings } from '@wordpress/block-editor';
import { PanelBody, TextControl } from '@wordpress/components';

export default function Edit({ attributes, setAttributes }) {
  const { textColor, backgroundColor } = attributes;

return (
    <>
        <InspectorControls>
            <PanelColorSettings
                title={ __( 'Colors' ) }
                colorSettings={[
                    {
                        value: textColor,
                        onChange: ( val ) => setAttributes( { textColor: val } ),
                        label: __( 'Text Color' ),
                    },
                    {
                        value: backgroundColor,
                        onChange: ( val ) => setAttributes( { backgroundColor: val } ),
                        label: __( 'Background Color' ),
                    },
                ]}
            />
        </InspectorControls>
        <div { ...useBlockProps() }>
            <div style={{ 
                color: textColor, 
                backgroundColor: backgroundColor, 
                border: `1px solid ${textColor}`,
                padding: '15px',
                borderRadius: '4px'
            }}>
                HUD Preview (Using Site Font)
            </div>
        </div>
    </>
);
}