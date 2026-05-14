<?php
// This file is generated. Do not modify it manually.
return array(
	'speed-hud' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/speed-hud',
		'version' => '0.1.0',
		'title' => 'Speed Hud',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Hud displayed on lower right of viewport to display page load speed.',
		'attributes' => array(
			'textColor' => array(
				'type' => 'string',
				'default' => '#f7996e'
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => 'rgba(18, 18, 18, 0.95)'
			)
		),
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'textdomain' => 'speed-hud',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScript' => 'file:./view.js'
	)
);
