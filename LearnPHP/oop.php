<?php

    class Product {
        public $name = "";
    }

    $coffee = new Product();
    $coffee->name = "Coffee";

    echo $coffee->name;

    echo PHP_EOL;

    $tea = new Product();
    $tea->name = "Lemon Tea";

    echo $tea->name;