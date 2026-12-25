<?php

// echo "coffee";

// print "Cost 5000 KHR";

// Variable & Output

// $name = "Coffee";
// $price = 5000;
// $qty = 2;

// echo "$name x $qty";
// echo " = " . ($qty * $price) . "KHR";


// Data Types

// $name = "Coffee";
// $qty = 2;
// $rating = 4.5;
// $paid = false;
// $note = null;

// var_dump("2");
// var_dump(2);

// Order qualify for discount?

$qty = 4;
$subtotal = $qty * 5000;
$discount = 0;

if($qty < 1) {
    echo "Invalid Quantity";
} else {

    if($subtotal >= 15000) {
        $discount = 1000;
    }

    echo $subtotal - $discount . "KHR";

}

