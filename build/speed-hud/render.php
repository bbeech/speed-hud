<?php
/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */
?>
<div <?php echo get_block_wrapper_attributes(); ?>>
    <div id="vitals-hud">
        <div style="border-bottom: 1px solid #f7996e; margin-bottom: 10px; font-weight: bold; font-size: 10px;">
            LIVE_PERFORMANCE
        </div>
        <div class="m-row"><span>Server</span> <span id="ttfb-val">--</span></div>
        <div class="m-row"><span>Load Time</span> <span id="load-val">--</span></div>
		<div class="m-row"><span>Layout Shift</span><span id="cls-val">0.000</span>
</div>
    </div>
</div>