import re

with open('phases_output.js', 'r', encoding='utf-8') as f:
    text = f.read()

# We can parse the array of objects by splitting on "    },"
# text looks like:
#   phases: [
#     {
#       id: 1,
#       title: "...",
#       content: `...`,
#       image: "...",
#       mood: "..."
#     },
#     ...
#     }
#   ],

# Extract the inside of the array
match = re.search(r'  phases: \[\n(.*?)\n  \],', text, re.DOTALL)
if not match:
    print("Could not find array")
    exit(1)

items_text = match.group(1)
# Split items by "    }," or "    }" at the end
items = re.split(r'    \},\n|    \}', items_text)
items = [i for i in items if i.strip()]

# The items we want to keep are indices 0-13, and 20-26 (which correspond to 21-27 in 1-based)
# Wait, let's check the titles of the items to be safe
parsed_items = []
for idx, item in enumerate(items):
    title_match = re.search(r'title: "(.*?)",', item)
    title = title_match.group(1) if title_match else str(idx)
    parsed_items.append({
        'original_idx': idx,
        'title': title,
        'text': item + '    }'
    })

# Keep indices 0 to 13 (The Curiosity ... to Proud Moments)
# And indices 20 to 26 (Building Community ... to Closing Line)
# Let's verify the titles:
keep_indices = list(range(14)) + list(range(20, 27))
kept_items = [parsed_items[i] for i in keep_indices if i < len(parsed_items)]

# Now we rewrite the IDs to be sequential
final_js = "  phases: [\n"
for new_id, item in enumerate(kept_items, 1):
    # Replace id: X, with id: new_id,
    new_text = re.sub(r'id: \d+,', f'id: {new_id},', item['text'])
    final_js += new_text
    if new_id < len(kept_items):
        final_js += ",\n"
    else:
        final_js += "\n"
final_js += "  ],"

# Read story.js
with open('story.js', 'r', encoding='utf-8') as f:
    story_content = f.read()

# Replace phases block
pattern = re.compile(r'  phases: \[\n.*?\n  \],', re.DOTALL)
new_story_content = pattern.sub(final_js, story_content)

with open('story.js', 'w', encoding='utf-8') as f:
    f.write(new_story_content)

print("Successfully updated story.js with deduplicated phases.")
