import json
import string
from common import *

filename = "../content/ingredients.json"
out_path = "../test_data/ingredients.sql"
TABLE_NAME = "ingredient"
COL_NAMES = "name, title, wikidata, is_vegan, is_vegetarian"
json_field_names = ["name",
                    "wikidata",
                    "vegan",
                    "vegetarian"

                    # "parents",
                    # "children"
                    ]
# non_string_fields = ["FIXME",
#                      ]

i = 0
outfile = createOutFile(out_path) # on shared thing to make things consistant

MAX_CHUNKS = 100

ing_writer = DataWriter(outfile, MAX_CHUNKS, TABLE_NAME, COL_NAMES)

# Usage
for data in parse_json(filename):
    # for each key in data
    for obj in data:
        # if contains en
        if "en" in data[obj]["name"]:

            second_layer_list = []

            # add name aka part of key
            second_layer_list.append( "\'" + str(obj[3:]) + "\'" )

            # add title aka name
            second_layer_list.append( "\'" + str(data[obj]["name"]["en"]).replace("'", "''") + "\'" )

            #add wiki
            second_layer_list.append( "\'" + str(data[obj]["wikidata"]["en"]).replace("'", "''") + "\'" if "wikidata" in data[obj] else "NULL")

            # add veg and veg
            # things will be true by default. aka Maybe is true
            # if things don't exist, null
            if("vegetarian" not in data[obj]):
                second_layer_list.append("NULL")
            else:
                second_layer_list.append( "FALSE" if not (data[obj]["vegetarian"]["en"] == "yes") else "TRUE")

            if ("vegan" not in data[obj]):
                second_layer_list.append("NULL")
            else:
                second_layer_list.append( "FALSE" if not (data[obj]["vegan"]["en"] == "yes") else "TRUE")
                
            row_out = "(" +",".join(second_layer_list)+ ")"

            # add data to our writer
            ing_writer.add(row_out)  

# flush what is left over
ing_writer.flush()   

outfile.close()
