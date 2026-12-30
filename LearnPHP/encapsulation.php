<?php

    class Stock {
        private $unit;

        public function __construct($start)
        {
            if($start < 0) {
                throw new InvalidArgumentException();
            }
            $this->unit = $start;
        }

        public function sell($qty)
        {
            if($qty < 1 || $qty > $this->unit) {
                echo "Invalid Stock";
                return false;
            }
            $this->unit -= $qty;
            return true;
        }

        public function remaining()
        {
            return $this->unit . "Peices";
        }

        public function restock($qty)
        {
            if($qty < 1) {
                echo "Invalid Quantity" . PHP_EOL;
                return false;
            } else {
                $this->unit += $qty;
                return true;
            }
        }

        //1. create function restock 1 parameter
        //2. Check condition if parameter below 1 => show invalid Quantity
        //3. else add to property $this->unit and return true
    }

    $coffee = new Stock(5);
    echo $coffee->sell(10) . PHP_EOL; // False
    echo $coffee->sell(2) . PHP_EOL; // True, unit = 3
    echo $coffee->remaining() . PHP_EOL;
    echo $coffee->restock(5) . PHP_EOL;
    echo $coffee->remaining() . PHP_EOL;