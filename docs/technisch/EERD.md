```erd
Table user {
  id integer [primary key]
  first_name varchar
  last_name varchar
  email varchar
  password varchar
  rank_id integer
  created_at timestamp
  updated_at timestamp
}
 
Table rank {
  id integer [primary key]
  title varchar
  points integer
}
 
Table product {
  id integer [primary key]
  title varchar
  body_header text [note: 'Header of the game']
  body_description text [note: 'Description of the game']
  created_at timestamp
  updated_at timestamp
  editions enum
  price decimal
}
 
Table cart {
  id integer [primary key]
  user_id integer
  created_at timestamp
}
 
Table cart_product {
  id integer [primary key]
  cart_id integer
  product_id integer
  quantity integer
  added_at timestamp
}
 
Table wishlist {
  id integer [primary key]
  user_id integer
  created_at timestamp
}
 
Table wishlist_product {
  id integer [primary key]
  wishlist_id integer
  product_id integer
}
 
Table payment {
  id integer [primary key]
  user_id integer
  payment_method varchar
  payment_status varchar
  created_at timestamp
}
 
Table "order" {
  id integer [primary key]
  user_id integer
  payment_id integer
  total_amount decimal
  status varchar
  created_at timestamp
}
 
Table order_product {
  id integer [primary key]
  order_id integer
  product_id integer
  quantity integer
  price_each decimal
}
 
Ref: user.rank_id > rank.id
Ref: wishlist.user_id > user.id
Ref: wishlist_product.wishlist_id > wishlist.id
Ref: wishlist_product.product_id > product.id
Ref: payment.user_id > user.id
Ref: cart.user_id > user.id
Ref: cart_product.cart_id > cart.id
Ref: cart_product.product_id > product.id
Ref: "order".user_id > user.id
Ref: "order".payment_id > payment.id
Ref: order_product.order_id > "order".id
Ref: order_product.product_id > product.id
 
```
https://dbdiagram.io/d/EERD-Premium-Webshop-Roy-6819b19e1ca52373f59c5dec
