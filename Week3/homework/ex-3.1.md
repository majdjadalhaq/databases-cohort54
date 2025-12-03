# Exercise 3.1 – SQL Normalization

## 1. Columns that violate 1NF
- **food_code** has multiple values in one cell.
- **food_description** has multiple values in one cell.
- **dinner_date** uses inconsistent formats, so it is not atomic.

## 2. Entities that can be extracted
- Member
- Dinner
- Venue
- Food
- Dinner–Food (because one dinner can have many foods)
- Member–Dinner (because many members can attend the same dinner)

## 3. Tables and columns for a 3NF solution

### members
- member_id (PK)
- member_name
- member_address

### venues
- venue_code (PK)
- venue_description

### dinners
- dinner_id (PK)
- dinner_date
- venue_code (FK)

### foods
- food_code (PK)
- food_description

### dinner_food
- dinner_id (FK, PK)
- food_code (FK, PK)

### member_dinner
- member_id (FK, PK)
- dinner_id (FK, PK)
