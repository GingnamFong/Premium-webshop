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

Table product_edition {
  id integer [primary key]
  product_id integer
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
  status boolean
}

Table payment {
  id integer [primary key]
  user_id integer
  payment_method varchar
  payment_status varchar
  created_at timestamp
}

Ref: user.rank_id > rank.id
Ref: product_edition.product_id > product.id
Ref: wishlist.user_id > user.id
Ref: wishlist_product.wishlist_id > wishlist.id
Ref: wishlist_product.product_id > product.id
Ref: payment.user_id > user.id
Ref: cart.user_id > user.id
Ref: cart_product.cart_id > cart.id
Ref: cart_product.product_id > product.id
```
![alt text](https://file%2B.vscode-resource.vscode-cdn.net/var/folders/gh/clpv743s0xnbhrbtctdp6z8m0000gn/T/TemporaryItems/NSIRD_screencaptureui_DQobxs/Screenshot%202025-04-24%20at%2010.34.45.png?version%3D1745483687639)
