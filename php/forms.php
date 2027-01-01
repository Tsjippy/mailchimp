<?php

namespace TSJIPPY\MAILCHIMP;

use TSJIPPY;

if (! defined('ABSPATH')) {
    exit;
}

add_action('tsjippy-forms-after-submit', function($object){
    $subscribeBlock = $object->getBlockByType("subscribe");

    if ($subscribeBlock) {
        $firstName      = $subscribeBlock[0]->block['attrs']['firstName'] ?? '';
        $lastName       = $subscribeBlock[0]->block['attrs']['lastname'] ?? '';
        $email          = $subscribeBlock[0]->block['attrs']['email'] ?? '';
        $phoneNumber    = $subscribeBlock[0]->block['attrs']['phoneNumber'] ?? '';
        $birthday       = $subscribeBlock[0]->block['attrs']['birthday'] ?? '';
        $address        = $subscribeBlock[0]->block['attrs']['address'] ?? '';

        $mailchimp = new Mailchimp();
        $mailchimp->addToMailchimp(
            $email = $object->submission->$email, 
            $firstName = $object->submission->$firstName, 
            $lastName = $object->submission->$lastName, 
            $phoneNumber = $object->submission->$phoneNumber, 
            $birthday = $object->submission->$birthday, 
            $address = $object->submission->$address
        );
    }
});