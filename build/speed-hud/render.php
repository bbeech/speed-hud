<?php
/**
 * render.php
 */
$text_color = $attributes['textColor'] ?? '#f7996e';
$bg_color   = $attributes['backgroundColor'] ?? 'rgba(18, 18, 18, 0.95)';

// Removed font-family logic. The border is now explicitly defined.
$hud_styles = sprintf(
    'color: %1$s !important; background-color: %2$s !important; border: 1px solid %1$s !important;',
    esc_attr( $text_color ),
    esc_attr( $bg_color )
);
?>

<div <?php echo get_block_wrapper_attributes(); ?>>
    <div id="vitals-hud" style="<?php echo $hud_styles; ?>">
        <div style="border-bottom: 1px solid currentColor; margin-bottom: 10px; font-weight: bold; font-size: 10px; letter-spacing: 1px; padding-bottom: 4px;">
            LIVE_PERFORMANCE
        </div>
        <div class="m-row"><span>Server</span><span id="ttfb-val">--</span></div>
        <div class="m-row"><span>Load Time</span><span id="load-val">--</span></div>
        <div class="m-row"><span>Layout Shift</span><span id="cls-val">0.000</span></div>
    </div>
</div>