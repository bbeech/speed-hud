import { __ } from '@wordpress/i18n';
import { useBlockProps } from '@wordpress/block-editor';
import './editor.scss';

export default function Edit() {
    return (
        <div { ...useBlockProps() }>
            <div className="hud-preview">
                <strong>⚡ SPEED_HUD_ACTIVE</strong>
                <p>Performance metrics will render on the frontend.</p>
            </div>
        </div>
    );
}