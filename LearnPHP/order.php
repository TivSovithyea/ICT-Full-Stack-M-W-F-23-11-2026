<?php

/*
    $raw = $_GET["qty"] ?? "0";

    $qty = filter_var($raw, FILTER_VALIDATE_INT);


    if($qty < 1) {
        echo "Invalid Quantity";
    } else {
        echo $qty * 5000;
    }
*/

    $method = $_SERVER['REQUEST_METHOD'];

    $raw = $_POST['qty'] ?? '0';

    var_dump($raw);

    $qty = filter_var($raw, FILTER_VALIDATE_INT);

    if($qty < 1) {
        echo "Invalid Quantity";
    } else {
        echo $qty * 5000;
    }