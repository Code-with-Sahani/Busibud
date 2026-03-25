<!-- Question 5 :API call karke response se count get krna hai jismein age more than 50 ho -->
<?php

$ch = curl_init('https://coderbyte.com/api/challenges/json/age-counting');

curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HEADER, 0);

$response = curl_exec($ch);
curl_close($ch);

$data = json_decode($response, true);

$str = $data["data"];

$items = explode(", ", $str);

$count = 0;

foreach ($items as $item) {
    
    if (strpos($item, "age=") === 0) {
        
        $age = str_replace("age=", "", $item);
        
        // agar age 50 ya usse zyada hai to count badhao
        if ((int)$age >= 50) {
            $count++;
        }
    }
}

echo $count;

?>