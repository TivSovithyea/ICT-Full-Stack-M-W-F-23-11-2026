<?php

function lineTotal($qty, $price)
{
    return $qty * $price;
}

$coffee = lineTotal(2, 5000);
echo $coffee;

// 1. Create function for print Hello World
// 2. Call the function 5 times

function printText($text = "Hello World")
{
    echo "$text \n";
};

printText("Hello");
printText("Hi");
printText("Welcome");
printText("ICT");
printText("Dara");
printText();