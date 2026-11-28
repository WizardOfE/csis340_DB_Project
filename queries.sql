begin;
-- 1 done
select count(barcode) from food_product;
-- 2 done
select count(name) from ingredient;
-- 3 done
select name from food_product where name like '%Walker%';
-- 4 done
select * from additive where is_vegan = '1';
-- 5 done
select brand_owner, count(brand_owner) from food_product group by brand_owner having count(brand_owner) > 99;

-- 6 interpreting "average" NOVA group as "mode" TODO: unfinished
-- What is the average NOVA group of each brands products?
SELECT 
    brand_owner,
    avg(nova_group :: INTEGER) -- casting bc not integer
FROM food_product
GROUP BY brand_owner;

-- 7 done
select additive_code, count(additive_code) as count_adds from food_additive group by additive_code order by count_adds desc limit 1;

-- 8 need to change how average is found ig TODO: unfinished
-- For those products with more additives than average, what is the average NOVA score?
SELECT 
    avg(fp.ecoscore)
FROM (
    SELECT 
        food_barcode, 
        count(additive_code) as additive_count 
    FROM food_additive 
    GROUP BY food_barcode
    HAVING count(additive_code) > (
        SELECT avg(cnt) FROM (
            SELECT food_barcode, count(additive_code) as cnt FROM food_additive GROUP BY food_barcode
        )
    ) 
) as selected_abv_avg
JOIN food_product fp ON fp.barcode = selected_abv_avg.food_barcode

-- 9 done
select ingredient_name from food_ingredient group by ingredient_name having count(ingredient_name) > 999;

-- 10 done
select avg(ns_point) from (
  select food_product.name, food_product.ns_point from food_product where food_product.barcode not in (
    select food_barcode from food_ingredient where food_ingredient.ingredient_name = 'wheat'
  )
);

-- 11 done
select allergen_name, count(allergen_name) as occurances from food_allergen group by allergen_name order by occurances desc limit 10;

-- 12 done
select f_all.allergen_name, count(f_ing.ingredient_name) as num_ingredients from food_allergen f_all
join food_product on f_all.food_barcode = food_product.barcode
join food_ingredient f_ing on food_product.barcode = f_ing.food_barcode
where f_all.allergen_name in (
  select allergen_name from food_allergen group by allergen_name order by count(allergen_name) desc limit 10
)
group by f_all.allergen_name; -- might need to aggregate based on wording of question

-- 13 done
select name from food_product where barcode in (
  select food_barcode from (select food_barcode, count(food_barcode) as num_ingredients from food_ingredient group by food_barcode) where num_ingredients > (
    select avg(fee) as average from (
      select food_barcode, count(food_barcode) as fee from food_ingredient group by food_barcode
    )
  ) and food_barcode in (
    select food_barcode from (select food_barcode, count(food_barcode) as num_allergens from food_allergen group by food_barcode) where num_allergens < (
      select avg(foo) as average from (
        select food_barcode, count(food_barcode) as foo from food_allergen group by food_barcode
      )
    )
  )
);

-- 14 done
-- For each vitamin's associated products, what is the average nutriscore, averge number of ingredients, and average number of additives?
WITH ingredient_cnt AS (
    SELECT
        food_barcode,
        count(*) as ing_count
    FROM food_ingredient
    GROUP BY food_barcode
),
additive_cnt AS (
    SELECT
        food_barcode,
        count(*) as add_count
    FROM food_ingredient
    GROUP BY food_barcode
)
SELECT
    fv.vitamin_name,
    avg(fp.ns_point) as avg_nutriscore,
    avg(ic.ing_count) as avg_ingredients,
    avg(ac.add_count) as avg_additives
FROM food_vitamin fv
JOIN food_product fp ON fp.barcode = fv.food_barcode
JOIN additive_cnt ac ON ac.food_barcode = fv.food_barcode
JOIN ingredient_cnt ic ON ic.food_barcode = fv.food_barcode
GROUP BY fv.vitamin_name;

-- 15 done
select p.name, count(f_nut) as nutrients, count(f_vit) as vitamins, count(f_all) as allergens, count(f_add) as additives from food_product p
join food_allergen f_all on p.barcode = f_all.food_barcode
join food_allergen f_add on p.barcode = f_add.food_barcode
join food_allergen f_nut on p.barcode = f_nut.food_barcode
join food_allergen f_vit on p.barcode = f_vit.food_barcode
where p.nova_group = '1'
group by p.name;

-- 16 done
select ingredient_name from food_ingredient group by ingredient_name order by count(ingredient_name) desc limit 1;

-- 17 done
select food_product.name from food_product 
join food_ingredient on food_ingredient.food_barcode = food_product.barcode
join food_allergen on food_allergen.food_barcode = food_product.barcode
where food_ingredient.ingredient_name in (
  select ingredient_name from food_ingredient group by ingredient_name order by count(ingredient_name) desc limit 1
) 
and food_allergen.allergen_name in (
  select allergen_name from food_allergen group by allergen_name order by count(allergen_name) desc limit 1
) 
group by food_product.name;

-- 18 done
-- Which ingredients and allergens have 100 products in common?
SELECT
    fi.ingredient_name,
    fa.allergen_name,
    count(fi.food_barcode) AS common_count
FROM food_ingredient fi
JOIN food_allergen fa
    ON fi.food_barcode = fa.food_barcode
GROUP BY fi.ingredient_name, fa.allergen_name
HAVING count(DISTINCT fi.food_barcode) = 100;

-- 19 done
-- Which products have all but one vegan ingredients? For example, product A has 10 ingredients, 9 are vegan, 1 is not so it qualifies. Product B has 5 ingredients, 3 are vegan but 2 are not, it does not qualify.
-- this selects barcodes
SELECT
    pnv.barcode
FROM (
    SELECT 
        fi1.food_barcode as barcode,
        count(*) AS total_count
    FROM food_ingredient fi1
    JOIN ingredient i
        ON i.name = fi1.ingredient_name
    GROUP BY fi1.food_barcode
) as pnv --prod_not_vegan
JOIN (
    SELECT 
        fi2.food_barcode as barcode,
        count(*) FILTER (WHERE i.is_vegan) AS vegan_count
    FROM food_ingredient fi2
    JOIN ingredient i
        ON i.name = fi2.ingredient_name
    GROUP BY fi2.food_barcode
) AS pv -- prod vegan
ON pv.barcode = pnv.barcode
WHERE (pnv.total_count - 1) = pv.vegan_count;

-- 20 done
select food_product.name from food_product 
join food_vitamin on food_vitamin.food_barcode = food_product.barcode
where food_vitamin.vitamin_name in (
  select vitamin_name from food_vitamin group by vitamin_name order by count(vitamin_name) asc limit 1
);
