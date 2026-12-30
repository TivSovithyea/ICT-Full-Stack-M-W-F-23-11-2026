<?php

    class Product {
        public $name;

        public function __construct($name)
        {
            $this->name = $name;
        }
    }

    $coffee = new Product("Ice Latte");
    echo $coffee->name;