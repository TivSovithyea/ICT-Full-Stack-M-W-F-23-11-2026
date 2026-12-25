<?php

$raw = $_GET["qty"] ?? "0";

$qty = filter_var($raw, FILTER_VALIDATE_INT);


if($qty < 1) {
    echo "Invalid Quantity";
} else {
    echo $qty * 5000;
}