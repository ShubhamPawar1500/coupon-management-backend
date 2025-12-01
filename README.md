# Coupon Management System

Tech Stack - Experss.js, MongoDB

Database schema design:

![db-schema](src/public/db_schema.JPG)

## Get Started

```

Clone the Repository

Enviroment Variable:
PORT=3000
DB_URL=mongodb_url

npm install
npm run dev

```

## Implemented Cases

Implemented REST API Endpoints.

| URI                           | HTTP verb | Description           |
| ----------------------------- | --------- | -------------------   |
| /apiv1/coupons                | GET       | Get all coupons       |
| /apiv1/coupons/\{id\}         | GET       | Get a coupon by id    |
| /apiv1/coupons                | POST      | Create a new coupon   |
| /apiv1/coupons/\{id\}         | PUT       | Update a coupon by id |
| /apiv1/coupons/\{id\}         | DELETE    | Delete a coupon by id |
| /apiv1/coupon-type            | CRUD      | CRUD operations       |
| /apiv1/applicable-coupons     | POST      | Get applicable coupons based on cart given in request body |
| /apiv1/apply-coupon/\{code\}  | POST      | Apply coupon on cart with given code |

***

(POST) apiv1/coupons : Request Body Example

```

{
    "type": "bxgy",
    "code": "MGGE789",
    "start_date": "11-28-2025",
    "end_date": "12-28-2025",
    "isActive": true,
    "usage_limit": 1,
    "per_user_limit": 1,
    "details": {
        "buy_products": [
            {
                "product_id": 1,
                "quantity": 3
            },
            {
                "product_id": 2,
                "quantity": 3
            }
        ],
        "get_products": [
            {
                "product_id": 3,
                "quantity": 1
            }
        ],
        "repition_limit": 2
    }
}

```

apiv1/applicable-coupons : Request Body Example

```

{
    "cart": {
        "items": [
            {
                "product_id": 1,
                "quantity": 6,
                "price": 50
            },
            {
                "product_id": 2,
                "quantity": 3,
                "price": 30
            },
            {
                "product_id": 3,
                "quantity": 2,
                "price": 25
            }
        ]
    }
}

```

apiv1/apply-coupon/\{code\} : Request Body Example

```

{
    "cart": {
        "items": [
            {
                "product_id": 1,
                "quantity": 6,
                "price": 50
            },
            {
                "product_id": 2,
                "quantity": 3,
                "price": 30
            },
            {
                "product_id": 3,
                "quantity": 2,
                "price": 25
            }
        ]
    },
    "userid": "XYZ123"
}

```

### Admin Cases

- Admin can add coupons and coupons type.
- Admin can set date validity to coupon by setting start date and end date to coupon.
- Admin can activate and deactivate any coupon.
- Admin can set coupon global usage limit and per user usage limit.
- Admin can set rules flexibly to coupon and can update it if needed (rules stored in json format).

### User Cases

- User can see applicable coupons to his cart.
- User can apply coupon codes to his cart and get discount if applicable.
- User will get appropriate error message if coupon is not valid.

## Unimplemented Cases

- User applying multiple coupons to his cart.
- Showing coupons to user that he can get if eligible item is added in cart.
- Rate Limiting to prevent abuse of coupon usage.
- Caching frequently used coupons.

## Limitations

- User can only apply single coupon to cart.
- Adding new coupon type will require its implementation in backend.

## Assumptions

- Assumed user, role based authentication and authorization already implemented.
- High availability of System with minimal latency.
- The system should be scalable and efficient.