<?php

    $drinks = ['Coca', 'Tea', 'Coffee', 'LemonTea'];

    // echo $drinks[2] . PHP_EOL;
    // echo $drinks[1];

    $item = [
        "name" => "Coffee",
        "price" => 6000
    ];

    // echo $item['name'] . ' ' . $item['price'];

    $carts = [
        [
            "name" => "Coffee",
            "price" => 5000,
            "qty" => 2
        ],
        [
            "name" => "Tea",
            "price" => 1500,
            "qty" => 3
        ],
        [
            "name" => "Matcha",
            "price" => 8000,
            "qty" => 1
        ]
    ];
/*
    $carts[0]['name'] = "Ice Latte";

    echo $carts[0]['name'] . ' x ' . $carts[0]['qty'] . ' = ' . ($carts[0]['qty'] * $carts[0]['price']);
    
    echo PHP_EOL;
    
    echo $carts[1]['name'] . ' x ' . $carts[1]['qty'] . ' = ' . ($carts[1]['qty'] * $carts[1]['price']);

    echo PHP_EOL;
    
    echo $carts[2]['name'] . ' x ' . $carts[2]['qty'] . ' = ' . ($carts[2]['qty'] * $carts[2]['price']);
*/


    // for($i = 0; $i < count($carts); $i++) {
    //     // echo "Hello world " . $i . PHP_EOL;
    //     echo $carts[$i]['name'] . ' x ' . $carts[$i]['qty'] . ' = ' . ($carts[$i]['qty'] * $carts[$i]['price']) . PHP_EOL;
    // }

    // foreach($drinks as $e) {
    //     echo $e . PHP_EOL;
    // }

    $total = 0;

    foreach($carts as $e) {
        $subtotal = $e['price'] * $e['qty'];
        $total = $total + $subtotal;
    }

    // echo "The total price is " . $total . "KHR";

    $names = array_column($carts, 'name');

    var_dump($names);

    echo count($carts);

    $prices = array_column($carts, 'price');

    var_dump($prices);

    echo PHP_EOL;

    echo array_sum($prices);

    // $names = array_column($carts, 'name');

    echo implode(", ", $names);