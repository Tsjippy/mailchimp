<?php
// This file is generated. Do not modify it manually.
return array(
	'subscribe' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'tsjippy-mailchimp/subscribe',
		'version' => '0.1.0',
		'title' => 'Subscribe to Mailchimp',
		'category' => 'form-blocks',
		'icon' => 'forms',
		'description' => 'Add this to auto-subscribe to Mailchimp when the form is submitted.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'textdomain' => 'tsjippy',
		'editorScript' => 'file:./index.js',
		'attributes' => array(
			'firstName' => array(
				'type' => 'string',
				'default' => ''
			),
			'lastname' => array(
				'type' => 'string',
				'default' => ''
			),
			'email' => array(
				'type' => 'string',
				'default' => ''
			),
			'phonenumber' => array(
				'type' => 'string',
				'default' => ''
			),
			'birthday' => array(
				'type' => 'string',
				'default' => ''
			),
			'address' => array(
				'type' => 'string',
				'default' => ''
			)
		)
	)
);
